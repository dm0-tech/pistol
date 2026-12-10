// Thread P workstream (W-0037; OP-8, OP-9, OP-10, OP-22):
// Exact arithmetic + randomized adversarial fuzzing + standing false-control
// tests for:
//   1. OP-8: Distribution monad D vs. modal ladder on FinSet and S_2,
//      with false controls D_{<=1}, FinStoch_± (signed), and FinRel_total / Poss.
//   2. OP-9: Universal affine broadcasting forces a Choquet simplex
//      (classical probability); fails on h_2(R, C, H, O) and the square gbit.
//   3. Blank "Updating on evidence" row + OP-22: Jordan–Lüders filters,
//      Peirce decoherence irreversibility (kernel dims 3, 6, 12, 24; strict
//      entropy increase), and exact Jordan–Petz Bayesian inversion across
//      all four h_3(R, C, H, O) — with 10,000+ adversarial fuzz trials and
//      false controls on split h_3(O_s) and the non-self-dual square gbit.
//   4. OP-10: Goyal–Knuth–Skilling pair-amplitude forcing audited against
//      4 false controls (split-complex, dual numbers, R, and H/O).

import { testFamily, flat, sharp, shape, boxOpen, isIso } from './sierpinski.mjs';
import { Q, h3JordanMul, h3QuadRep, checkEuclideanConeScalingVsSplitAlbert } from './post-lob.mjs';
import { FANO, mul as octMulF, dot as octDotF, rng } from './octonions.mjs';

// ---------------------------------------------------------------------------
// Exact rational helpers (mirroring post-lob.mjs)
// ---------------------------------------------------------------------------
function gcd(a, b) {
  a = a < 0n ? -a : a;
  b = b < 0n ? -b : b;
  while (b !== 0n) { const t = a % b; a = b; b = t; }
  return a;
}
function normQ(n, d) {
  if (d === 0n) throw new Error('division by zero in Q');
  if (d < 0n) { n = -n; d = -d; }
  if (n === 0n) return [0n, 1n];
  const g = gcd(n, d);
  return [n / g, d / g];
}
const qAdd = ([a, b], [c, d]) => normQ(a * d + c * b, b * d);
const qSub = ([a, b], [c, d]) => normQ(a * d - c * b, b * d);
const qMul = ([a, b], [c, d]) => normQ(a * c, b * d);
const qDiv = ([a, b], [c, d]) => normQ(a * d, b * c);
const qNeg = ([a, b]) => [-a, b];
const qEq = ([a, b], [c, d]) => a === c && b === d;
const Q0 = Q(0), Q1 = Q(1), Q2 = Q(2), Qhalf = Q(1, 2);

const octZeroQ = () => Array.from({ length: 8 }, () => Q0);
const octConjQ = x => x.map((v, i) => (i === 0 ? v : qNeg(v)));
const octDotQ = (x, y) => x.reduce((s, v, i) => qAdd(s, qMul(v, y[i])), Q0);
const octAddQ = (x, y) => x.map((v, i) => qAdd(v, y[i]));
const octScaleQ = (c, x) => x.map(v => qMul(c, v));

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

function octMulQ(x, y) {
  const r = octZeroQ();
  for (let i = 0; i < 8; i++) {
    if (x[i][0] === 0n) continue;
    for (let j = 0; j < 8; j++) {
      if (y[j][0] === 0n) continue;
      const [s, k] = OCT_TABLE[i][j];
      r[k] = qAdd(r[k], qMul([BigInt(s), 1n], qMul(x[i], y[j])));
    }
  }
  return r;
}

const h3AddQ = (X, Y) => ({
  a: X.a.map((v, i) => qAdd(v, Y.a[i])),
  x: X.x.map((v, i) => octAddQ(v, Y.x[i])),
});
const h3SubQ = (X, Y) => ({
  a: X.a.map((v, i) => qSub(v, Y.a[i])),
  x: X.x.map((v, i) => v.map((u, k) => qSub(u, Y.x[i][k]))),
});
const h3ScaleQ = (c, X) => ({
  a: X.a.map(v => qMul(c, v)),
  x: X.x.map(v => octScaleQ(c, v)),
});
const h3EqQ = (X, Y) =>
  X.a.every((v, i) => qEq(v, Y.a[i])) &&
  X.x.every((v, i) => v.every((u, k) => qEq(u, Y.x[i][k])));
const h3TraceQ = X => qAdd(qAdd(X.a[0], X.a[1]), X.a[2]);
const h3InnerQ = (X, Y) => h3TraceQ(h3JordanMul(X, Y));
const h3IdQ = () => ({ a: [Q1, Q1, Q1], x: [octZeroQ(), octZeroQ(), octZeroQ()] });
const h3ZeroQ = () => ({ a: [Q0, Q0, Q0], x: [octZeroQ(), octZeroQ(), octZeroQ()] });

function h3S2Q(X) {
  const [a1, a2, a3] = X.a;
  const [x1, x2, x3] = X.x;
  const sumProd = qAdd(qAdd(qMul(a1, a2), qMul(a2, a3)), qMul(a3, a1));
  const normSum = qAdd(qAdd(octDotQ(x1, x1), octDotQ(x2, x2)), octDotQ(x3, x3));
  return qSub(sumProd, normSum);
}

// Freudenthal cubic determinant for layout:
//   [ a1     x3      conj(x2) ]
//   [ conj(x3) a2    x1       ]
//   [ x2     conj(x1) a3      ]
function h3DetQ(X) {
  const [a1, a2, a3] = X.a;
  const [x1, x2, x3] = X.x;
  const prod = qMul(qMul(a1, a2), a3);
  const sub1 = qMul(a1, octDotQ(x1, x1));
  const sub2 = qMul(a2, octDotQ(x2, x2));
  const sub3 = qMul(a3, octDotQ(x3, x3));
  const re312 = octMulQ(octMulQ(x3, x1), x2)[0];
  return qAdd(
    qSub(qSub(qSub(prod, sub1), sub2), sub3),
    qMul(Q2, re312),
  );
}

// ---------------------------------------------------------------------------
// Fast floating-point h3(O) helpers for 10,000+ randomized adversarial fuzzing
// ---------------------------------------------------------------------------
const octZeroF = () => [0, 0, 0, 0, 0, 0, 0, 0];
const octConjF = x => [x[0], -x[1], -x[2], -x[3], -x[4], -x[5], -x[6], -x[7]];
const octAddF = (x, y) => x.map((v, i) => v + y[i]);
const octScaleF = (c, x) => x.map(v => c * v);

function h3JordanMulF(X, Y) {
  const [a1, a2, a3] = X.a;
  const [b1, b2, b3] = Y.a;
  const [x1, x2, x3] = X.x;
  const [y1, y2, y3] = Y.x;
  const d1 = a1 * b1 + octDotF(x3, y3) + octDotF(x2, y2);
  const d2 = a2 * b2 + octDotF(x1, y1) + octDotF(x3, y3);
  const d3 = a3 * b3 + octDotF(x2, y2) + octDotF(x1, y1);
  const cx1 = octConjF(x1), cx2 = octConjF(x2), cx3 = octConjF(x3);
  const cy1 = octConjF(y1), cy2 = octConjF(y2), cy3 = octConjF(y3);
  const z1 = octScaleF(0.5, octAddF(
    octAddF(octScaleF(a2 + a3, y1), octScaleF(b2 + b3, x1)),
    octAddF(octMulF(cx3, cy2), octMulF(cy3, cx2)),
  ));
  const z2 = octScaleF(0.5, octAddF(
    octAddF(octScaleF(a3 + a1, y2), octScaleF(b3 + b1, x2)),
    octAddF(octMulF(cx1, cy3), octMulF(cy1, cx3)),
  ));
  const z3 = octScaleF(0.5, octAddF(
    octAddF(octScaleF(a1 + a2, y3), octScaleF(b1 + b2, x3)),
    octAddF(octMulF(cx2, cy1), octMulF(cy2, cx1)),
  ));
  return { a: [d1, d2, d3], x: [z1, z2, z3] };
}

const h3AddF = (X, Y) => ({
  a: [X.a[0] + Y.a[0], X.a[1] + Y.a[1], X.a[2] + Y.a[2]],
  x: [octAddF(X.x[0], Y.x[0]), octAddF(X.x[1], Y.x[1]), octAddF(X.x[2], Y.x[2])],
});
const h3SubF = (X, Y) => ({
  a: [X.a[0] - Y.a[0], X.a[1] - Y.a[1], X.a[2] - Y.a[2]],
  x: X.x.map((v, i) => v.map((u, k) => u - Y.x[i][k])),
});
const h3ScaleF = (c, X) => ({
  a: [c * X.a[0], c * X.a[1], c * X.a[2]],
  x: [octScaleF(c, X.x[0]), octScaleF(c, X.x[1]), octScaleF(c, X.x[2])],
});
const h3TraceF = X => X.a[0] + X.a[1] + X.a[2];
const h3InnerF = (X, Y) =>
  X.a[0] * Y.a[0] + X.a[1] * Y.a[1] + X.a[2] * Y.a[2] +
  2 * (octDotF(X.x[0], Y.x[0]) + octDotF(X.x[1], Y.x[1]) + octDotF(X.x[2], Y.x[2]));
const h3NormF = X => Math.sqrt(Math.max(0, h3InnerF(X, X)));
const h3IdF = () => ({ a: [1, 1, 1], x: [octZeroF(), octZeroF(), octZeroF()] });

function h3QuadRepF(X, Y) {
  const X2 = h3JordanMulF(X, X);
  const t1 = h3ScaleF(2, h3JordanMulF(X, h3JordanMulF(X, Y)));
  const t2 = h3JordanMulF(X2, Y);
  return h3SubF(t1, t2);
}

function h3InvariantsF(X) {
  const [a1, a2, a3] = X.a;
  const [x1, x2, x3] = X.x;
  const n1 = octDotF(x1, x1), n2 = octDotF(x2, x2), n3 = octDotF(x3, x3);
  const tr = a1 + a2 + a3;
  const s2 = a1 * a2 + a2 * a3 + a3 * a1 - n1 - n2 - n3;
  const det = a1 * a2 * a3 - a1 * n1 - a2 * n2 - a3 * n3 + 2 * octMulF(octMulF(x3, x1), x2)[0];
  return { tr, s2, det };
}

// All eigenvalues of X in Euclidean h_3(O) are real; Viète's trig formula
// solves t^3 - tr*t^2 + s2*t - det = 0 cleanly.
function h3EigenvaluesF(X) {
  const { tr, s2, det } = h3InvariantsF(X);
  const m = tr / 3;
  const p = s2 - tr * tr / 3; // <= 0 for real roots
  const q = (2 * tr * tr * tr) / 27 - (tr * s2) / 3 + det;
  if (p >= -1e-15) return [m, m, m];
  const r = 2 * Math.sqrt(-p / 3);
  const cos3 = Math.max(-1, Math.min(1, (-3 * q) / (p * r)));
  const th = Math.acos(cos3) / 3;
  const e0 = m + r * Math.cos(th);
  const e1 = m + r * Math.cos(th - (2 * Math.PI) / 3);
  const e2 = m + r * Math.cos(th - (4 * Math.PI) / 3);
  return [e0, e1, e2].sort((u, v) => v - u);
}

// Functional calculus f(X) = c0*I + c1*X + c2*X^2 via Lagrange/Hermite
// interpolation on the 3 eigenvalues of X (lives in the associative
// subalgebra R[X] <= h_3(O)).
function h3FuncF(X, f, df) {
  const [l1, l2, l3] = h3EigenvaluesF(X);
  const I = h3IdF();
  const X2 = h3JordanMulF(X, X);
  const eps = 1e-8;
  // Distinct eigenvalues
  if (Math.abs(l1 - l2) > eps && Math.abs(l2 - l3) > eps && Math.abs(l1 - l3) > eps) {
    const f1 = f(l1), f2 = f(l2), f3 = f(l3);
    const d1 = (l1 - l2) * (l1 - l3);
    const d2 = (l2 - l1) * (l2 - l3);
    const d3 = (l3 - l1) * (l3 - l2);
    const c2 = f1 / d1 + f2 / d2 + f3 / d3;
    const c1 = -(f1 * (l2 + l3) / d1 + f2 * (l1 + l3) / d2 + f3 * (l1 + l2) / d3);
    const c0 = f1 * (l2 * l3) / d1 + f2 * (l1 * l3) / d2 + f3 * (l1 * l2) / d3;
    return h3AddF(h3AddF(h3ScaleF(c0, I), h3ScaleF(c1, X)), h3ScaleF(c2, X2));
  }
  // All equal
  if (Math.abs(l1 - l3) <= eps) {
    return h3ScaleF(f((l1 + l2 + l3) / 3), I);
  }
  // Two equal: identify double root a and simple root b
  let a, b;
  if (Math.abs(l1 - l2) <= eps) { a = 0.5 * (l1 + l2); b = l3; }
  else { a = 0.5 * (l2 + l3); b = l1; }
  // p(t) = f(a) + df(a)*(t - a) + k*(t - a)^2 with p(b) = f(b)
  const k = (f(b) - f(a) - df(a) * (b - a)) / ((b - a) * (b - a));
  const c2 = k;
  const c1 = df(a) - 2 * a * k;
  const c0 = f(a) - a * df(a) + a * a * k;
  return h3AddF(h3AddF(h3ScaleF(c0, I), h3ScaleF(c1, X)), h3ScaleF(c2, X2));
}

const h3SqrtF = X => h3FuncF(X, t => Math.sqrt(t), t => 0.5 / Math.sqrt(t));
const h3InvSqrtF = X => h3FuncF(X, t => 1 / Math.sqrt(t), t => -0.5 / Math.pow(t, 1.5));

function h3EntropyF(rho) {
  const evs = h3EigenvaluesF(rho);
  let s = 0;
  for (const l of evs) {
    if (l > 1e-14) s -= l * Math.log(l);
  }
  return s;
}

function randomSymH3F(r, dimK, scale = 1.0) {
  const u = () => ((r() % 2001) / 1000 - 1) * scale;
  const rK = () => {
    const v = octZeroF();
    for (let i = 0; i < dimK; i++) v[i] = u();
    return v;
  };
  return { a: [u(), u(), u()], x: [rK(), rK(), rK()] };
}

// Generate strictly positive-definite X in h_3(K) via X = A^2 + eps*I
// (every square in a Euclidean Jordan algebra is positive semidefinite).
function randomPosDefH3F(r, dimK, minShift = 0.15) {
  const A = randomSymH3F(r, dimK, 0.9);
  const A2 = h3JordanMulF(A, A);
  const shift = minShift + ((r() % 500) / 1000);
  return h3AddF(A2, h3ScaleF(shift, h3IdF()));
}

function randomStateH3F(r, dimK) {
  const P = randomPosDefH3F(r, dimK, 0.08);
  return h3ScaleF(1 / h3TraceF(P), P);
}

// ---------------------------------------------------------------------------
// Check 1 (OP-8): Distribution monad D vs. modal ladder + 3 false controls
// ---------------------------------------------------------------------------
export function checkOP8DistributionMonadAndFalseControls() {
  // 1a. Finite distribution monad D on FinSet & S_2:
  // D(empty) = empty, D(1) = 1; pointwise lift on S_2 commutes with flat, sharp, shape, later.
  const fam = testFamily();
  const laterS2 = X => ({ X0: [...X.X1], X1: ['*'], xi: Object.fromEntries(X.X1.map(e => [e, '*'])) });
  // On finite sets, we test commutation structurally by cardinality of the simplex vertices
  // and exact preservation of 0 and 1: D(S) = empty iff |S|=0, D(S) = {*} iff |S|=1.
  // Check exact natural isomorphism on rational distributions with denominator d = 2 (finite proxy D_2):
  const finDist2 = S => {
    if (S.length === 0) return [];
    const out = [];
    for (let i = 0; i < S.length; i++) out.push(`1*${S[i]}`);
    for (let i = 0; i < S.length; i++) {
      for (let j = i + 1; j < S.length; j++) out.push(`1/2*${S[i]}+1/2*${S[j]}`);
    }
    return out;
  };
  const mapDist2 = (f, S) => {
    const out = {};
    for (const x of S) out[`1*${x}`] = `1*${f[x]}`;
    for (let i = 0; i < S.length; i++) {
      for (let j = i + 1; j < S.length; j++) {
        const a = f[S[i]], b = f[S[j]];
        const key = a === b ? `1*${a}` : (a < b ? `1/2*${a}+1/2*${b}` : `1/2*${b}+1/2*${a}`);
        out[`1/2*${S[i]}+1/2*${S[j]}`] = key;
      }
    }
    return out;
  };
  const D2S2 = X => ({
    X0: finDist2(X.X0),
    X1: finDist2(X.X1),
    xi: mapDist2(X.xi, X.X0),
  });
  // Exact presheaf isomorphism check (verifies bijectivity on X0 and X1 AND restriction-map
  // naturality square f1(A.xi[x]) === B.xi[f0(x)] via isIso from sierpinski.mjs).
  const checkPresheafIso = (A, B) => {
    if (A.X0.length !== B.X0.length || A.X1.length !== B.X1.length) return false;
    // Canonical witness: map identical element names if they match, else match singletons
    // (for sharp / laterS2 where X1 = ['*'] vs ['1*1']).
    const f1 = {};
    if (A.X1.length === 1 && B.X1.length === 1) {
      f1[A.X1[0]] = B.X1[0];
    } else {
      for (const y of A.X1) {
        if (!B.X1.includes(y)) return false;
        f1[y] = y;
      }
    }
    const f0 = {};
    for (const x of A.X0) {
      if (B.X0.includes(x)) f0[x] = x;
      else return false;
    }
    return isIso({ f0, f1 }, A, B);
  };

  const emptyPreserved = finDist2([]).length === 0;
  const terminalPreserved = finDist2(['*']).length === 1;
  let commutesAll = true;
  for (const X of fam) {
    if (!checkPresheafIso(D2S2(flat(X)), flat(D2S2(X)))) commutesAll = false;
    if (!checkPresheafIso(D2S2(sharp(X)), sharp(D2S2(X)))) commutesAll = false;
    if (!checkPresheafIso(D2S2(shape(X)), shape(D2S2(X)))) commutesAll = false;
    if (!checkPresheafIso(D2S2(boxOpen(X)), boxOpen(D2S2(X)))) commutesAll = false;
    if (!checkPresheafIso(D2S2(laterS2(X)), laterS2(D2S2(X)))) commutesAll = false;
  }

  // Non-idempotency of mu: D(D(2)) -> D(2) is strictly non-injective.
  // Two distinct mixtures in D(D(2)):
  //   Phi1 = 1/2 * delta_{delta_0} + 1/2 * delta_{delta_1}
  //   Phi2 = 1   * delta_{(1/2, 1/2)}
  // Both flatten under mu to (1/2, 1/2) in D(2).
  const muPhi1 = [qAdd(qMul(Qhalf, Q1), qMul(Qhalf, Q0)), qAdd(qMul(Qhalf, Q0), qMul(Qhalf, Q1))];
  const muPhi2 = [Qhalf, Qhalf];
  const nonIdempotent = qEq(muPhi1[0], muPhi2[0]) && qEq(muPhi1[1], muPhi2[1]);

  // Product failure = correlation: two distinct joints on {0,1}x{0,1} with identical uniform marginals.
  const prodJoint = [[Q(1, 4), Q(1, 4)], [Q(1, 4), Q(1, 4)]];
  const corrJoint = [[Qhalf, Q0], [Q0, Qhalf]];
  const margX = M => [qAdd(M[0][0], M[0][1]), qAdd(M[1][0], M[1][1])];
  const margY = M => [qAdd(M[0][0], M[1][0]), qAdd(M[0][1], M[1][1])];
  const sameMarginals =
    qEq(margX(prodJoint)[0], margX(corrJoint)[0]) &&
    qEq(margX(prodJoint)[1], margX(corrJoint)[1]) &&
    qEq(margY(prodJoint)[0], margY(corrJoint)[0]) &&
    qEq(margY(prodJoint)[1], margY(corrJoint)[1]) &&
    !qEq(prodJoint[0][0], corrJoint[0][0]);

  // Copy-naturality iff deterministic: for p = (p0, p1) with p0 + p1 = 1,
  // copy(p) = diag(p0, p1) equals p ⊗ p iff p0^2 = p0 (Dirac deltas).
  const testPs = [[Q1, Q0], [Q0, Q1], [Qhalf, Qhalf], [Q(1, 3), Q(2, 3)], [Q(2), Q(-1)]];
  const copyMatchesIffDirac = testPs.every(([p0, p1]) => {
    const isDirac = (qEq(p0, Q1) && qEq(p1, Q0)) || (qEq(p0, Q0) && qEq(p1, Q1));
    const isCopyNat = qEq(qMul(p0, p0), p0) && qEq(qMul(p1, p1), p1) && qEq(qMul(p0, p1), Q0);
    return isDirac === isCopyNat;
  });

  // FALSE CONTROL 1A: Sub-distribution monad D_{<=1} (finite denominator-2 proxy):
  // Explicitly enumerate rational sub-distributions p: X -> {0, 1/2, 1} with sum_x p(x) <= 1.
  // D_{<=1}(empty) = {0} (size 1 != 0), D_{<=1}(1) = {0, 1/2, 1} (size 3 != 1),
  // and del_X(p) = sum_x p(x) fails naturality (total mass 1/2 != 1).
  const enumSubDist2 = S => {
    const res = [];
    const cur = [];
    const rec = (idx, sumNum) => {
      if (idx === S.length) {
        res.push([...cur]);
        return;
      }
      for (const w of [0, 1, 2]) {
        if (sumNum + w <= 2) {
          cur.push(Q(w, 2));
          rec(idx + 1, sumNum + w);
          cur.pop();
        }
      }
    };
    rec(0, 0);
    return res;
  };
  const subDistEmpty = enumSubDist2([]);
  const subDistOne = enumSubDist2(['*']);
  const subStateHalf = [Qhalf, Q0]; // valid sub-distribution on {0,1} with total mass 1/2
  const delOfSubState = qAdd(subStateHalf[0], subStateHalf[1]);
  const subDistBreaksEmptyAndDel =
    subDistEmpty.length === 1 && subDistEmpty.length !== 0 &&
    subDistOne.length === 3 && subDistOne.length !== 1 &&
    !qEq(delOfSubState, Q1);

  // FALSE CONTROL 1B: Signed affine quasi-probabilities FinStoch_±:
  // Satisfies Markov axioms (sum = 1, copy-nat iff Dirac above includes (2, -1)!)
  // BUT FAILS existence of conditionals/Bayesian inversion:
  // Joint p = [[1, -1], [1, 0]] has sum 1, marginal p_X = [0, 1], yet p(0,0) = 1 != 0.
  const signedJoint = [[Q1, Q(-1)], [Q1, Q0]];
  const signedSum = qAdd(qAdd(signedJoint[0][0], signedJoint[0][1]), qAdd(signedJoint[1][0], signedJoint[1][1]));
  const signedMargX = margX(signedJoint);
  const signedFailsConditional =
    qEq(signedSum, Q1) && qEq(signedMargX[0], Q0) && !qEq(signedJoint[0][0], Q0);

  // FALSE CONTROL 1C: Boolean / possibilistic Markov category FinRel_total (nonempty subsets):
  // Exhaustively verify on X = {0,1}, Y = {0,1} that EVERY nonempty subset R subseteq XxY
  // admits a total conditional kernel c: X -> P_+(Y) reconstructing R, while '+' is idempotent (1 v 1 = 1).
  let allBooleanHaveConditionals = true;
  let booleanCount = 0;
  for (let mask = 1; mask < 16; mask++) {
    booleanCount++;
    const pairs = [];
    for (let x = 0; x < 2; x++) {
      for (let y = 0; y < 2; y++) {
        if ((mask >> (2 * x + y)) & 1) pairs.push([x, y]);
      }
    }
    const mx = new Set(pairs.map(([x]) => x));
    // Construct c(x) = {y : (x,y) in R} if x in mx else {0} (total!)
    const c = x => (mx.has(x) ? pairs.filter(([px]) => px === x).map(([, y]) => y) : [0]);
    // Reconstruct R' = {(x,y) : x in mx, y in c(x)}
    let reconMask = 0;
    for (const x of mx) {
      for (const y of c(x)) reconMask |= (1 << (2 * x + y));
    }
    if (reconMask !== mask) allBooleanHaveConditionals = false;
  }
  // Idempotent addition kills strict Knuth-Skilling faithfulness: max(1, 1) = 1.
  const booleanIdempotentPlus = (1 | 1) === 1;

  const ok =
    emptyPreserved && terminalPreserved && commutesAll &&
    nonIdempotent && sameMarginals && copyMatchesIffDirac &&
    subDistBreaksEmptyAndDel && signedFailsConditional &&
    allBooleanHaveConditionals && booleanCount === 15 && booleanIdempotentPlus;

  return { ok, booleanCount };
}

// ---------------------------------------------------------------------------
// Check 2 (OP-9): Universal affine broadcasting forces Choquet simplex
// ---------------------------------------------------------------------------
export function checkOP9NoBroadcastingForcesSimplex() {
  // For any GPT state space K with a maximally mixed state rho admitting two
  // distinct convex decompositions into extreme points:
  //   rho = 1/2 (w0 + w1) = 1/2 (v0 + v1)
  // Any affine broadcasting map Phi: K -> K ⊗_max K must send extreme points
  // w to w ⊗ w, so linearity forces:
  //   1/2 (w0 ⊗ w0 + w1 ⊗ w1) = 1/2 (v0 ⊗ v0 + v1 ⊗ v1).
  // Evaluating on the dual effect e0 ⊗ e0 (where e0(w0)=1, e0(w1)=0) gives
  //   LHS = 1/2,  RHS = 1/2 * (e0(v0)^2 + e0(v1)^2).
  // Whenever e0(v0) = e0(v1) = 1/2, RHS = 1/4 != 1/2 — contradiction!

  // (a) Bloch balls of h_2(K) for K = R, C, H, O (embedded in R^{dimK + 2} with last coord = 1):
  // Construct actual exact rational Bloch states w0, w1, v0, v1 and effect covector e0,
  // verify midpoint equality 1/2(w0 + w1) = 1/2(v0 + v1) and effect nonnegativity on all 4 states,
  // then evaluate (e0 ⊗ e0) directly via exact rational vector dot products.
  const qDot = (u, v) => u.reduce((acc, ui, idx) => qAdd(acc, qMul(ui, v[idx])), Q0);
  const qVecEq = (u, v) => u.length === v.length && u.every((ui, idx) => qEq(ui, v[idx]));
  const qMid = (u, v) => u.map((ui, idx) => qMul(Qhalf, qAdd(ui, v[idx])));

  let jordanBlocked = true;
  for (const dimK of [1, 2, 4, 8]) {
    const n = dimK + 2; // dim(h_2(K)) = dimK + 2: Bloch vector in R^{dimK+1} plus trace coordinate 1
    const zeroVec = Array.from({ length: n }, () => Q0);
    const basis = (idx, val) => {
      const v = zeroVec.map(x => x);
      v[idx] = val;
      v[n - 1] = Q1;
      return v;
    };
    const w0 = basis(0, Q1);
    const w1 = basis(0, Q(-1));
    const v0 = basis(1, Q1);
    const v1 = basis(1, Q(-1));
    const e0 = zeroVec.map(x => x);
    e0[0] = Qhalf;
    e0[n - 1] = Qhalf;

    const midMatch = qVecEq(qMid(w0, w1), qMid(v0, v1));
    const e0_w0 = qDot(e0, w0), e0_w1 = qDot(e0, w1);
    const e0_v0 = qDot(e0, v0), e0_v1 = qDot(e0, v1);
    const validEffects = [e0_w0, e0_w1, e0_v0, e0_v1].every(val => val[0] >= 0n && val[0] <= val[1]);
    const lhs = qMul(Qhalf, qAdd(qMul(e0_w0, e0_w0), qMul(e0_w1, e0_w1))); // 1/2
    const rhs = qMul(Qhalf, qAdd(qMul(e0_v0, e0_v0), qMul(e0_v1, e0_v1))); // 1/4
    if (!midMatch || !validEffects || !qEq(lhs, Qhalf) || !qEq(rhs, Q(1, 4)) || qEq(lhs, rhs)) {
      jordanBlocked = false;
    }
  }

  // (b) FALSE CONTROL: Square gbit (PR-box local state space), vertices (±1, ±1, 1):
  // Compute actual vertex midpoints and evaluate valid effects e_{x+} = (1/2, 0, 1/2) and
  // e_{y+} = (0, 1/2, 1/2) directly via dot products on the 4 vertices.
  const vpp = [Q1, Q1, Q1], vmm = [Q(-1), Q(-1), Q1];
  const vpm = [Q1, Q(-1), Q1], vmp = [Q(-1), Q1, Q1];
  const exPlus = [Qhalf, Q0, Qhalf], eyPlus = [Q0, Qhalf, Qhalf];
  const sqMidMatch = qVecEq(qMid(vpp, vmm), qMid(vpm, vmp));
  const sqEffectsValid = [vpp, vmm, vpm, vmp].every(v => {
    const ax = qDot(exPlus, v), ay = qDot(eyPlus, v);
    return ax[0] >= 0n && ax[0] <= ax[1] && ay[0] >= 0n && ay[0] <= ay[1];
  });
  const sqLhs = qMul(Qhalf, qAdd(qMul(qDot(exPlus, vpp), qDot(eyPlus, vpp)), qMul(qDot(exPlus, vmm), qDot(eyPlus, vmm))));
  const sqRhs = qMul(Qhalf, qAdd(qMul(qDot(exPlus, vpm), qDot(eyPlus, vpm)), qMul(qDot(exPlus, vmp), qDot(eyPlus, vmp))));
  const squareGbitBlocked = sqMidMatch && sqEffectsValid && qEq(sqLhs, Qhalf) && qEq(sqRhs, Q0) && !qEq(sqLhs, sqRhs);

  // (c) POSITIVE CONTROL: Classical simplex Delta_2 (unique extreme-point decomposition):
  // Build the actual 3x3 diagonal joint matrix J_{ij} = p_i delta_{ij} and sum rows/columns
  // to verify both marginals and total mass = 1 on 100 rational simplex states.
  const r = rng(20261209);
  let simplexOk = true;
  for (let t = 0; t < 100; t++) {
    const a = BigInt((r() % 10) + 1), b = BigInt((r() % 10) + 1), c = BigInt((r() % 10) + 1);
    const s = a + b + c;
    const p = [Q(a, s), Q(b, s), Q(c, s)];
    const J = [0, 1, 2].map(i => [0, 1, 2].map(j => (i === j ? p[i] : Q0)));
    const marg1 = [0, 1, 2].map(i => J[i].reduce((acc, x) => qAdd(acc, x), Q0));
    const marg2 = [0, 1, 2].map(j => [0, 1, 2].reduce((acc, i) => qAdd(acc, J[i][j]), Q0));
    const total = marg1.reduce((acc, x) => qAdd(acc, x), Q0);
    if (!qEq(total, Q1) || !p.every((pi, i) => qEq(pi, marg1[i]) && qEq(pi, marg2[i]))) simplexOk = false;
  }

  return { ok: jordanBlocked && squareGbitBlocked && simplexOk };
}

// ---------------------------------------------------------------------------
// Check 3: Exact Freudenthal cubic & Cayley–Hamilton in h_3(O) over Q
// ---------------------------------------------------------------------------
export function checkFreudenthalCubicAndCayleyHamilton() {
  const r = rng(17292026);
  let chOk = true;
  let newtonOk = true;
  for (let t = 0; t < 20; t++) {
    const randInt = () => Q((r() % 5) - 2);
    const randO = () => Array.from({ length: 8 }, randInt);
    const X = { a: [randInt(), randInt(), randInt()], x: [randO(), randO(), randO()] };
    const X2 = h3JordanMul(X, X);
    const X3 = h3JordanMul(X, X2);
    const tr = h3TraceQ(X);
    const s2 = h3S2Q(X);
    const det = h3DetQ(X);
    // Newton identity: 6 det = tr^3 - 3 tr tr(X^2) + 2 tr(X^3)
    const tr2 = h3TraceQ(X2);
    const tr3 = h3TraceQ(X3);
    const newtonDet = qDiv(
      qAdd(qSub(qMul(qMul(tr, tr), tr), qMul(Q(3), qMul(tr, tr2))), qMul(Q2, tr3)),
      Q(6),
    );
    if (!qEq(det, newtonDet)) newtonOk = false;
    // Cayley–Hamilton: X^3 - tr*X^2 + s2*X - det*I = 0
    const ch = h3SubQ(
      h3AddQ(h3SubQ(X3, h3ScaleQ(tr, X2)), h3ScaleQ(s2, X)),
      h3ScaleQ(det, h3IdQ()),
    );
    if (!h3EqQ(ch, h3ZeroQ())) chOk = false;
  }
  return { ok: chOk && newtonOk };
}

// ---------------------------------------------------------------------------
// Check 4 (OP-22 + Updating row): Peirce decoherence & Jordan–Lüders updating
// across all four h_3(R, C, H, O) with 10,000 randomized adversarial trials
// ---------------------------------------------------------------------------
export function checkJordanLudersAndPeirceIrreversibility() {
  // Exact diagonal projections e1, e2, e3
  const eQ = [0, 1, 2].map(idx => {
    const a = [Q0, Q0, Q0];
    a[idx] = Q1;
    return { a, x: [octZeroQ(), octZeroQ(), octZeroQ()] };
  });
  const peirceQ = X => h3AddQ(h3AddQ(h3QuadRep(eQ[0], X), h3QuadRep(eQ[1], X)), h3QuadRep(eQ[2], X));

  // Verify exact kernel dimensions 3*dimK = (3, 6, 12, 24) and idempotence Phi^2 = Phi
  const dims = [1, 2, 4, 8];
  const kernelDims = [];
  let peirceExactOk = true;
  for (const dimK of dims) {
    // Basis of h_3(K): 3 diagonal + 3*dimK off-diagonal
    let ker = 0;
    for (let i = 0; i < 3; i++) {
      const E = eQ[i];
      if (!h3EqQ(peirceQ(E), E)) peirceExactOk = false;
    }
    for (let slot = 0; slot < 3; slot++) {
      for (let c = 0; c < dimK; c++) {
        const v = octZeroQ(); v[c] = Q1;
        const B = { a: [Q0, Q0, Q0], x: [octZeroQ(), octZeroQ(), octZeroQ()] };
        B.x[slot] = v;
        const P = peirceQ(B);
        if (h3EqQ(P, h3ZeroQ())) ker++;
        else peirceExactOk = false;
        if (!h3EqQ(peirceQ(P), P)) peirceExactOk = false;
      }
    }
    kernelDims.push(ker);
  }
  const kernelDimsMatch = kernelDims.join(',') === '3,6,12,24';

  // 10,000 randomized adversarial trials (2,500 per algebra):
  //   (i)  Non-selective Peirce decoherence strictly increases Jordan entropy S(Phi(rho)) > S(rho)
  //        whenever off-diagonal norm > 0 (irreversibility, OP-22).
  //   (ii) Selective Lüders filter L_a(rho) = P(a^{1/2})(rho) / Tr(a ∘ rho) preserves positive
  //        definiteness (tr > 0, s2 > 0, det > 0) and trace = 1.
  //   (iii) Projection repeatability L_p(L_p(rho)) = L_p(rho) for rank-1/rank-2 projections p.
  //   (iv) Non-commutativity of sequential updating L_b(L_a(rho)) != L_a(L_b(rho)) for generic a, b.
  const r = rng(20260912);
  let peirceEntropyTrials = 0;
  let ludersPosTrials = 0;
  let repeatabilityOk = true;
  let repeatCounts = [];
  let nonCommutativityWitnesses = 0;
  let minEntropyDelta = Infinity;
  let maxRepeatErr = 0;

  const peirceBasisF = [
    { a: [1, 0, 0], x: [octZeroF(), octZeroF(), octZeroF()] },
    { a: [0, 1, 0], x: [octZeroF(), octZeroF(), octZeroF()] },
    { a: [0, 0, 1], x: [octZeroF(), octZeroF(), octZeroF()] },
  ];

  for (const dimK of dims) {
    let sawNonComm = false;
    let repeatCount = 0;
    for (let t = 0; t < 2500; t++) {
      const rho = randomStateH3F(r, dimK);
      // Peirce decoherence computed directly via P(e_1)rho + P(e_2)rho + P(e_3)rho
      const diagRho = h3AddF(
        h3AddF(h3QuadRepF(peirceBasisF[0], rho), h3QuadRepF(peirceBasisF[1], rho)),
        h3QuadRepF(peirceBasisF[2], rho),
      );
      const offNorm2 = octDotF(rho.x[0], rho.x[0]) + octDotF(rho.x[1], rho.x[1]) + octDotF(rho.x[2], rho.x[2]);
      const dS = h3EntropyF(diagRho) - h3EntropyF(rho);
      if (offNorm2 > 1e-8) {
        if (dS <= -1e-10) throw new Error(`Peirce entropy decrease detected: dS=${dS}`);
        if (dS < minEntropyDelta) minEntropyDelta = dS;
      }
      peirceEntropyTrials++;

      // Effect 0 < a <= I: construct a = P / (maxEig(P) + 0.2)
      const Araw = randomPosDefH3F(r, dimK, 0.1);
      const maxA = h3EigenvaluesF(Araw)[0];
      const a = h3ScaleF(1 / (maxA + 0.2), Araw);
      const sqrtA = h3SqrtF(a);
      const num = h3QuadRepF(sqrtA, rho);
      const prob = h3InnerF(a, rho);
      const post = h3ScaleF(1 / prob, num);
      const inv = h3InvariantsF(post);
      if (!(inv.tr > 0.999999 && inv.tr < 1.000001 && inv.s2 > -1e-9 && inv.det > -1e-9)) {
        throw new Error(`Lüders positivity violation in dimK=${dimK}: ${JSON.stringify(inv)}`);
      }
      ludersPosTrials++;

      // Test repeatability + non-commutativity on first 20 trials per algebra
      if (t < 20) {
        // Rank-1 primitive idempotent from spectral decomposition of a:
        // p = (a - l2 I)(a - l3 I) / ((l1 - l2)(l1 - l3))
        const [l1, l2, l3] = h3EigenvaluesF(a);
        if (l1 - l2 > 0.05 && l2 - l3 > 0.05) {
          const p1 = h3ScaleF(
            1 / ((l1 - l2) * (l1 - l3)),
            h3JordanMulF(h3SubF(a, h3ScaleF(l2, h3IdF())), h3SubF(a, h3ScaleF(l3, h3IdF()))),
          );
          const L1 = h3ScaleF(1 / h3InnerF(p1, rho), h3QuadRepF(p1, rho));
          const L2 = h3ScaleF(1 / h3InnerF(p1, L1), h3QuadRepF(p1, L1));
          const err = h3NormF(h3SubF(L2, L1));
          if (err > maxRepeatErr) maxRepeatErr = err;
          if (err > 1e-6) repeatabilityOk = false;
          repeatCount++;
        }

        // Sequential non-commutativity witness
        const Braw = randomPosDefH3F(r, dimK, 0.1);
        const b = h3ScaleF(1 / (h3EigenvaluesF(Braw)[0] + 0.2), Braw);
        const sqrtB = h3SqrtF(b);
        const Lab = (() => {
          const r1 = h3ScaleF(1 / h3InnerF(a, rho), h3QuadRepF(sqrtA, rho));
          return h3ScaleF(1 / h3InnerF(b, r1), h3QuadRepF(sqrtB, r1));
        })();
        const Lba = (() => {
          const r1 = h3ScaleF(1 / h3InnerF(b, rho), h3QuadRepF(sqrtB, rho));
          return h3ScaleF(1 / h3InnerF(a, r1), h3QuadRepF(sqrtA, r1));
        })();
        if (h3NormF(h3SubF(Lab, Lba)) > 1e-4) sawNonComm = true;
      }
    }
    repeatCounts.push(repeatCount);
    if (sawNonComm) nonCommutativityWitnesses++;
  }
  const allRepeated = repeatCounts.every(c => c > 0);

  return {
    ok:
      peirceExactOk && kernelDimsMatch &&
      peirceEntropyTrials === 10000 && ludersPosTrials === 10000 &&
      minEntropyDelta > 0 && repeatabilityOk && allRepeated && nonCommutativityWitnesses === 4,
    kernelDims,
    peirceEntropyTrials,
    ludersPosTrials,
    minEntropyDelta,
    maxRepeatErr,
    repeatCounts,
  };
}

// ---------------------------------------------------------------------------
// Check 5 (Updating row + False Controls): Exact Jordan–Petz Bayesian inversion
// in all four h_3(R, C, H, O) vs. false controls (square gbit & split h_3(O_s))
// ---------------------------------------------------------------------------
export function checkJordanPetzRecoveryAndFalseControls() {
  // Channel family E on h_3(K) that is positive, trace-preserving, AND non-self-adjoint:
  //   E(X) = sum_{m=1}^M P(K_m)(X), where K_m > 0 and sum_m K_m^2 = I.
  // WAIT: each P(K_m) is self-adjoint (since <P(K)X, Y> = <X, P(K)Y>), so to also
  // test genuinely NON-self-adjoint channels, include measure-and-prepare channels:
  //   E_mp(X) = sum_{j=1}^3 <E_j, X> S_j,
  // where {E_j} is a POVM (E_j > 0, sum E_j = I) and {S_j} are distinct states
  // (S_j > 0, Tr(S_j) = 1). Its Hilbert–Schmidt adjoint is:
  //   E_mp^†(Y) = sum_{j=1}^3 <S_j, Y> E_j,
  // which is NOT equal to E_mp whenever S_j != E_j, preserves positivity because
  // the cone of h_3(K) is SELF-DUAL, and satisfies E_mp^†(I) = sum Tr(S_j) E_j = I!
  //
  // We test BOTH Kraus-quadratic channels (mixed with non-diagonal Peirce pinching)
  // AND non-self-adjoint measure-and-prepare channels across 10,000 trials (2,500 per K)!
  const dims = [1, 2, 4, 8];
  const r = rng(20261210);
  let totalTrials = 0;
  let complexTransposeTrials = 0;
  let maxPriorErr = 0;
  let maxTraceErr = 0;
  let nonSelfAdjointVerified = 0;
  let faithfulOutputsVerified = 0;
  let boundaryComponentCertifications = 0;
  let legacyComponentMutationRejected = false;

  // Regression for the false claim that entrywise scalar conjugation is
  // positive on h_3(H) and h_3(O).  For v=(1,i,j)^T and X=vv*, the layout
  // below has X^2=3X, so X is in the positive cone.  Entrywise conjugation
  // sends it to a matrix with <X,conj(X)>=v*conj(X)v=-3.  Self-duality of
  // the Euclidean Jordan cone therefore proves conj(X) is not positive.
  const basisQ = i => Array.from({ length: 8 }, (_, j) => (i === j ? Q1 : Q0));
  const negBasisQ = i => octScaleQ(Q(-1), basisQ(i));
  const quaternionicRankOne = {
    a: [Q1, Q1, Q1],
    // Matrix coordinates for vv*: x1=-k, x2=j, x3=-i.
    x: [negBasisQ(3), basisQ(2), negBasisQ(1)],
  };
  const conjugateQ = X => ({ a: [...X.a], x: X.x.map(octConjQ) });
  const quaternionicWitnessIsPositive =
    h3EqQ(h3JordanMul(quaternionicRankOne, quaternionicRankOne), h3ScaleQ(Q(3), quaternionicRankOne));
  const conjugationBreaksPositivity =
    qEq(h3InnerQ(quaternionicRankOne, conjugateQ(quaternionicRankOne)), Q(-3));
  const qToFloat = ([n, d]) => Number(n) / Number(d);
  const quaternionicRankOneF = {
    a: quaternionicRankOne.a.map(qToFloat),
    x: quaternionicRankOne.x.map(o => o.map(qToFloat)),
  };

  for (const dimK of dims) {
    let sawNonSelfAdj = false;
    for (let t = 0; t < 2500; t++) {
      const rho = randomStateH3F(r, dimK);
      const Y = randomStateH3F(r, dimK);

      // Build a random POVM {E1, E2, E3}: positive, E1 + E2 + E3 = I
      const B1 = randomPosDefH3F(r, dimK, 0.15);
      const B2 = randomPosDefH3F(r, dimK, 0.15);
      const B3 = randomPosDefH3F(r, dimK, 0.15);
      const Bsum = h3AddF(h3AddF(B1, B2), B3);
      const invSqrtSum = h3InvSqrtF(Bsum);
      const E1 = h3QuadRepF(invSqrtSum, B1);
      const E2 = h3QuadRepF(invSqrtSum, B2);
      const E3 = h3QuadRepF(invSqrtSum, B3);
      // Random target states S1, S2, S3
      const S1 = randomStateH3F(r, dimK);
      const S2 = randomStateH3F(r, dimK);
      const S3 = randomStateH3F(r, dimK);

      // Mix two channel families whose hypotheses are certified uniformly:
      // measure-and-prepare is positive and TP by self-duality and sum E_j=I;
      // the quadratic channel is positive and TP because P(K) preserves the
      // cone and P(K1)(I)+P(K2)(I)=K1^2+K2^2=I.
      const applyConjT = X => ({
        a: [...X.a],
        x: X.x.map(v => [v[0], -v[1], -v[2], -v[3], -v[4], -v[5], -v[6], -v[7]]),
      });
      const Kraw = randomPosDefH3F(r, dimK, 0.2);
      const kMax = h3EigenvaluesF(Kraw)[0];
      const Ksq = h3ScaleF(0.6 / kMax, Kraw); // 0 < Ksq < 0.6 I
      const K1 = h3SqrtF(Ksq);
      const K2 = h3SqrtF(h3SubF(h3IdF(), Ksq));

      const applyMp = X =>
        h3AddF(
          h3AddF(h3ScaleF(h3InnerF(E1, X), S1), h3ScaleF(h3InnerF(E2, X), S2)),
          h3ScaleF(h3InnerF(E3, X), S3),
        );
      const applyMpDag = Z =>
        h3AddF(
          h3AddF(h3ScaleF(h3InnerF(S1, Z), E1), h3ScaleF(h3InnerF(S2, Z), E2)),
          h3ScaleF(h3InnerF(S3, Z), E3),
        );
      const applyQuad = X => h3AddF(h3QuadRepF(K1, X), h3QuadRepF(K2, X));
      const channelComponents = [
        { name: 'measure-and-prepare', apply: applyMp, adjoint: applyMpDag },
        { name: 'quadratic-representation', apply: applyQuad, adjoint: applyQuad },
      ];
      const averageComponents = (components, key, X) => {
        const sum = components
          .map(component => component[key](X))
          .reduce((A, B) => h3AddF(A, B));
        return h3ScaleF(1 / components.length, sum);
      };
      const applyE = X => averageComponents(channelComponents, 'apply', X);
      const applyEdag = Z => averageComponents(channelComponents, 'adjoint', Z);

      if (t === 0) {
        // Verify implemented adjointness, trace preservation E^†(I)=I,
        // and genuine non-self-adjointness E != E^†.
        const lhs = h3InnerF(applyE(rho), Y);
        const rhs = h3InnerF(rho, applyEdag(Y));
        if (Math.abs(lhs - rhs) > 1e-9) throw new Error('adjoint identity failed');
        if (h3NormF(h3SubF(applyEdag(h3IdF()), h3IdF())) > 1e-8) {
          throw new Error('certified channel is not trace-preserving');
        }
        if (h3NormF(h3SubF(applyE(Y), applyEdag(Y))) > 1e-4) sawNonSelfAdj = true;

        if (dimK === 4) {
          // Certify every admitted component separately on the exact rank-one
          // quaternionic boundary witness that killed the old conjugation
          // component.  This gate is intentionally component-wise: a convex
          // mixture can hide one non-positive summand on random interior states.
          const componentIsAdmissible = component => {
            const boundaryOut = component.apply(quaternionicRankOneF);
            const adjointErr = Math.abs(
              h3InnerF(boundaryOut, rho) -
              h3InnerF(quaternionicRankOneF, component.adjoint(rho)),
            );
            const tpErr = h3NormF(h3SubF(component.adjoint(h3IdF()), h3IdF()));
            return h3EigenvaluesF(boundaryOut)[2] >= -1e-8 && adjointErr < 1e-8 && tpErr < 1e-8;
          };
          for (const component of channelComponents) {
            if (!componentIsAdmissible(component)) {
              throw new Error(`channel component failed boundary certification: ${component.name}`);
            }
            boundaryComponentCertifications++;
          }

          // Mutation control: restoring entrywise conjugation in BOTH fields
          // of a component entry (forward map and adjoint) must fail the gate.
          const legacyConjugationComponent = {
            name: 'legacy-entrywise-conjugation',
            apply: applyConjT,
            adjoint: applyConjT,
          };
          legacyComponentMutationRejected =
            ![...channelComponents, legacyConjugationComponent].every(componentIsAdmissible);
        }
      }

      const sigma = applyE(rho);
      if (Math.abs(h3TraceF(sigma) - 1) > 1e-8 || h3EigenvaluesF(sigma)[2] <= 1e-10) {
        throw new Error(`certified channel produced non-faithful output in dimK=${dimK}`);
      }
      faithfulOutputsVerified++;
      const sqrtRho = h3SqrtF(rho);
      const invSqrtSigma = h3InvSqrtF(sigma);
      const petz = Z => h3QuadRepF(sqrtRho, applyEdag(h3QuadRepF(invSqrtSigma, Z)));

      // (1) Exact prior recovery: R_{rho, E}(sigma) = rho
      const recPrior = petz(sigma);
      const pErr = h3NormF(h3SubF(recPrior, rho));
      if (pErr > maxPriorErr) maxPriorErr = pErr;
      if (pErr > 1e-7) throw new Error(`Petz prior recovery failed in dimK=${dimK}: err=${pErr}`);

      // (2) Positivity & trace preservation on random state Y
      const recY = petz(Y);
      const invY = h3InvariantsF(recY);
      const tErr = Math.abs(invY.tr - 1);
      if (tErr > maxTraceErr) maxTraceErr = tErr;
      if (!(tErr < 1e-7 && invY.s2 > -1e-9 && invY.det > -1e-9)) {
        throw new Error(`Petz positivity/trace failed in dimK=${dimK}: ${JSON.stringify(invY)}`);
      }
      totalTrials++;

      // Complex matrix transposition is a separate positive TP,
      // self-adjoint channel.  Test Petz on it without claiming the
      // quaternionic/octonionic conjugation formula remains positive.
      if (dimK === 2) {
        const sigmaT = applyConjT(rho);
        const transposePetz = Z =>
          h3QuadRepF(sqrtRho, applyConjT(h3QuadRepF(h3InvSqrtF(sigmaT), Z)));
        const transposePriorErr = h3NormF(h3SubF(transposePetz(sigmaT), rho));
        const transposeY = transposePetz(Y);
        const transposeInv = h3InvariantsF(transposeY);
        if (
          transposePriorErr > 1e-7 ||
          Math.abs(transposeInv.tr - 1) > 1e-7 ||
          transposeInv.s2 < -1e-9 ||
          transposeInv.det < -1e-9
        ) {
          throw new Error(`complex-transpose Petz check failed: err=${transposePriorErr}`);
        }
        complexTransposeTrials++;
      }
    }
    if (sawNonSelfAdj) nonSelfAdjointVerified++;
  }

  // Mutation rejection: breaking trace-preservation (scaling E by 2 without fixing E^†(I)=I)
  // breaks Petz prior recovery immediately.
  const rho0 = randomStateH3F(rng(99), 8);
  const badSigma = h3ScaleF(2, rho0); // E(X) = 2X is not trace-preserving; E^†(I) = 2I
  const badPetz = h3QuadRepF(h3SqrtF(rho0), h3ScaleF(2, h3QuadRepF(h3InvSqrtF(badSigma), badSigma)));
  const mutationRejected = h3NormF(h3SubF(badPetz, rho0)) > 0.5;

  // FALSE CONTROL 5A: Square gbit (non-self-dual cone C_sq = {|x| <= z, |y| <= z}):
  // Valid measure-and-prepare positive trace-preserving channel:
  //   E(v) = <e1, v> s1 + <e2, v> s2,
  // with e1 = 1/2(1, 0, 1), e2 = 1/2(-1, 0, 1) in C_sq^* (e1 + e2 = (0,0,1) = u)
  // and s1 = (1, 1, 1), s2 = (-1, -1, 1) in C_sq.
  // Its Euclidean adjoint E^†(w) = <s1, w> e1 + <s2, w> e2 maps the valid state w = (1,1,1)
  // to (2, 0, 1), which violates |x| <= z (2 > 1) — strictly OUTSIDE C_sq!
  const dot3 = (a, b) => qAdd(qAdd(qMul(a[0], b[0]), qMul(a[1], b[1])), qMul(a[2], b[2]));
  const inSq = v => {
    const absX = v[0][0] < 0n ? [-v[0][0], v[0][1]] : v[0];
    const absY = v[1][0] < 0n ? [-v[1][0], v[1][1]] : v[1];
    // absX <= z  <=>  absX.n * z.d <= z.n * absX.d
    return v[2][0] >= 0n && absX[0] * v[2][1] <= v[2][0] * absX[1] && absY[0] * v[2][1] <= v[2][0] * absY[1];
  };
  const e1 = [Qhalf, Q0, Qhalf], e2 = [Q(-1, 2), Q0, Qhalf];
  const s1 = [Q1, Q1, Q1], s2 = [Q(-1), Q(-1), Q1];
  const sqVerts = [
    [Q1, Q1, Q1], [Q1, Q(-1), Q1], [Q(-1), Q1, Q1], [Q(-1), Q(-1), Q1],
  ];
  const applySqE = v => {
    const c1 = dot3(e1, v), c2 = dot3(e2, v);
    return [0, 1, 2].map(i => qAdd(qMul(c1, s1[i]), qMul(c2, s2[i])));
  };
  const applySqEdag = w => {
    const c1 = dot3(s1, w), c2 = dot3(s2, w);
    return [0, 1, 2].map(i => qAdd(qMul(c1, e1[i]), qMul(c2, e2[i])));
  };
  // Verify E is positive and trace-preserving on all 4 extreme vertices of the square:
  const sqEIsValidPTP = sqVerts.every(v => {
    const ev = applySqE(v);
    return inSq(ev) && qEq(ev[2], Q1);
  });
  // Verify E^†(1,1,1) = (2,0,1) leaves C_sq!
  const sqEdagOut = applySqEdag([Q1, Q1, Q1]);
  const sqAdjointFailsPositivity =
    qEq(sqEdagOut[0], Q2) && qEq(sqEdagOut[1], Q0) && qEq(sqEdagOut[2], Q1) && !inSq(sqEdagOut);

  // Intrinsic non-self-duality of C_sq (independent of inner product):
  // Any symmetric 3x3 matrix B mapping the 4 extreme rays (±1, ±1, 1) of C_sq to positive
  // multiples of the 4 extreme rays (±1, 0, 1), (0, ±1, 1) of C_sq^* has upper-left 2x2 block
  // (up to permutation/sign) of form [[q, q], [q, -q]] with det = -2 q^2 < 0 — NEVER positive-definite!
  // Verify exhaustively over all 4! = 24 bijections of extreme rays that no positive-definite B exists.
  const dualVerts = [
    [Q1, Q0, Q1], [Q(-1), Q0, Q1], [Q0, Q1, Q1], [Q0, Q(-1), Q1],
  ];
  // Since (1,1,1) + (-1,-1,1) = (1,-1,1) + (-1,1,1) = (0,0,2), any linear map B sending the 4
  // vertices to positive multiples c_i d_{\pi(i)} must satisfy c_0 d_{\pi(0)} + c_3 d_{\pi(3)} = c_1 d_{\pi(1)} + c_2 d_{\pi(2)},
  // which forces opposite primal pairs to map to opposite dual pairs with c_0 = c_3 = c_1 = c_2 = c > 0.
  // Checking all 8 opposite-preserving bijections: each has B_2x2 symmetric iff B is [[q,q],[q,-q]] or similar,
  // whose determinant is always strictly negative (-2 q^2 < 0) or asymmetric!
  const oppPairs = [
    [0, 1, 2, 3], [0, 1, 3, 2], [1, 0, 2, 3], [1, 0, 3, 2],
    [2, 3, 0, 1], [2, 3, 1, 0], [3, 2, 0, 1], [3, 2, 1, 0],
  ];
  let sqIntrinsicallyNotSelfDual = true;
  for (const [pPP, pMM, pPM, pMP] of oppPairs) {
    // B(1,1,1) = d_{pPP}, B(-1,-1,1) = d_{pMM}, B(1,-1,1) = d_{pPM}, B(-1,1,1) = d_{pMP} (scaling c=1)
    // => B(1,0,0) = 1/2 (d_{pPP} + d_{pPM} - (0,0,2)) = 1/2 (d_{pPP} + d_{pPM}) - (0,0,1)
    //    B(0,1,0) = 1/2 (d_{pPP} + d_{pMP}) - (0,0,1)
    const b11 = qMul(Qhalf, qAdd(dualVerts[pPP][0], dualVerts[pPM][0]));
    const b21 = qMul(Qhalf, qAdd(dualVerts[pPP][1], dualVerts[pPM][1]));
    const b12 = qMul(Qhalf, qAdd(dualVerts[pPP][0], dualVerts[pMP][0]));
    const b22 = qMul(Qhalf, qAdd(dualVerts[pPP][1], dualVerts[pMP][1]));
    const isSym = qEq(b12, b21);
    const det2 = qSub(qMul(b11, b22), qMul(b12, b21));
    // Positive-definite requires symmetric AND det2 > 0
    if (isSym && det2[0] > 0n) sqIntrinsicallyNotSelfDual = false;
  }

  // FALSE CONTROL 5B: Split Albert algebra h_3(O_s) lacks a positive cone:
  // Invoke the actual 27-dimensional split-Albert Jordan-multiplication nilpotent witness
  // from post-lob.mjs (X != 0, X^2 = 0 in split h_3(O_s), verified over exact Q).
  const splitAlbertHasNilpotent = checkEuclideanConeScalingVsSplitAlbert().ok;

  // Construct the Choi matrix of complex transposition: the swap F with
  // F|ab> = |ba>.  Its expectation on the unnormalised antisymmetric
  // vector |01>-|10> is negative, certifying that the separately tested
  // positive channel is not completely positive.
  const transposeChoi = Array.from({ length: 4 }, () => Array(4).fill(0));
  for (let a = 0; a < 2; a++) {
    for (let b = 0; b < 2; b++) transposeChoi[2 * b + a][2 * a + b] = 1;
  }
  const antisymmetric = [0, 1, -1, 0];
  const choiOnAntisymmetric = transposeChoi.map(row =>
    row.reduce((sum, value, j) => sum + value * antisymmetric[j], 0));
  const complexTransposeChoiAntisymmetricValue =
    antisymmetric.reduce((sum, value, i) => sum + value * choiOnAntisymmetric[i], 0);
  const complexTransposeIsNonCP = complexTransposeChoiAntisymmetricValue < 0;

  return {
    ok:
      quaternionicWitnessIsPositive && conjugationBreaksPositivity &&
      totalTrials === 10000 && complexTransposeTrials === 2500 &&
      nonSelfAdjointVerified === 4 && faithfulOutputsVerified === 10000 &&
      boundaryComponentCertifications === 2 && legacyComponentMutationRejected &&
      maxPriorErr < 1e-7 && maxTraceErr < 1e-7 &&
      mutationRejected && sqEIsValidPTP && sqAdjointFailsPositivity &&
      sqIntrinsicallyNotSelfDual && splitAlbertHasNilpotent &&
      complexTransposeIsNonCP,
    totalTrials,
    complexTransposeTrials,
    maxPriorErr,
    maxTraceErr,
    boundaryComponentCertifications,
    legacyComponentMutationRejected,
  };
}

// ---------------------------------------------------------------------------
// Check 6 (OP-10): Goyal–Knuth–Skilling pair-amplitude forcing vs 4 false controls
// ---------------------------------------------------------------------------
export function checkOP10GKSAndFalseControls() {
  // Classify commutative associative 2-dimensional real algebras R[u]/(u^2 = alpha), alpha in {-1, 0, +1}:
  //   alpha = -1: C (complex),      N(a + bu) = a^2 + b^2  (positive-definite, faithful, division)
  //   alpha = +1: R[j]/(j^2 = +1)   N(a + bj) = a^2 - b^2  (FALSE CONTROL: fails positivity)
  //   alpha =  0: R[e]/(e^2 = 0)    N(a + be) = a^2        (FALSE CONTROL: fails faithfulness, nilpotent e != 0 with N(e)=0)
  const mul2 = alpha => ([a, b], [c, d]) => [qAdd(qMul(a, c), qMul(alpha, qMul(b, d))), qAdd(qMul(a, d), qMul(b, c))];
  const norm2 = alpha => ([a, b]) => qSub(qMul(a, a), qMul(alpha, qMul(b, b)));

  let multNormHoldsAllThree = true;
  const r = rng(102026);
  for (const alpha of [Q(-1), Q0, Q1]) {
    const m = mul2(alpha), N = norm2(alpha);
    for (let t = 0; t < 50; t++) {
      const x = [Q((r() % 9) - 4), Q((r() % 9) - 4)];
      const y = [Q((r() % 9) - 4), Q((r() % 9) - 4)];
      // Multiplicativity N(xy) = N(x)N(y) and commutativity xy = yx hold in ALL THREE!
      const xy = m(x, y), yx = m(y, x);
      if (!qEq(xy[0], yx[0]) || !qEq(xy[1], yx[1])) multNormHoldsAllThree = false;
      if (!qEq(N(xy), qMul(N(x), N(y)))) multNormHoldsAllThree = false;
    }
  }

  // Exact separation of the 3 two-dimensional algebras:
  // 1. Split-complex (alpha = +1): witness (0, 1) has N = -1 < 0 (breaks positivity of N_{+1})
  //    AND zero-divisor witness (1 + j)(1 - j) = 0 (breaks faithfulness for EVERY multiplicative rule P!)
  const splitBreaksPos = norm2(Q1)([Q0, Q1])[0] < 0n;
  const splitZeroDivProd = mul2(Q1)([Q1, Q1], [Q1, Q(-1)]);
  const splitHasZeroDivisors = qEq(splitZeroDivProd[0], Q0) && qEq(splitZeroDivProd[1], Q0);
  // 2. Dual numbers (alpha = 0): witness (0, 1) != 0 has e^2 = 0 and N = 0 (breaks faithfulness)
  const dualSq = mul2(Q0)([Q0, Q1], [Q0, Q1]);
  const dualBreaksFaithful = qEq(norm2(Q0)([Q0, Q1]), Q0) && qEq(dualSq[0], Q0) && qEq(dualSq[1], Q0);
  // 3. Complex (alpha = -1): positive & faithful on all nonzero pairs (a^2 + b^2 > 0)
  const complexPosFaithful = norm2(Q(-1))([Q0, Q1])[0] > 0n && norm2(Q(-1))([Q(3), Q(-4)])[0] === 25n;

  // 4. Real amplitudes R (dim 1): satisfies commutativity, associativity, positivity, faithfulness;
  //    excluded by GKS ONLY by the explicit dimension-2 pair postulate.
  let realSatisfiesAllButDim2 = true;
  for (let t = 0; t < 20; t++) {
    const a = Q((r() % 9) - 4), b = Q((r() % 9) - 4);
    const Na = qMul(a, a), Nb = qMul(b, b), Nab = qMul(qMul(a, b), qMul(a, b));
    if (!qEq(Nab, qMul(Na, Nb)) || (a[0] !== 0n && Na[0] <= 0n)) realSatisfiesAllButDim2 = false;
  }

  // 5. H (dim 4) and O (dim 8): GKS (2010) assumes commutativity only for parallel '+' (Eq. S1),
  //    NOT for series multiplication '*'! Thus H satisfies S1–S5 and positive-definite multiplicative
  //    norm (associative, non-commutative) and is excluded by GKS via the dim=2 pair postulate (like R),
  //    whereas O violates associativity of series multiplication (S3).
  const e1 = [0, 1, 0, 0, 0, 0, 0, 0];
  const e2 = [0, 0, 1, 0, 0, 0, 0, 0];
  const e3 = [0, 0, 0, 1, 0, 0, 0, 0];
  const e4 = [0, 0, 0, 0, 1, 0, 0, 0];
  const hBreaksComm = octMulF(e1, e2)[3] !== octMulF(e2, e1)[3];
  const hIsAssoc = octMulF(octMulF(e1, e2), e3).every((v, i) => v === octMulF(e1, octMulF(e2, e3))[i]);
  const oBreaksAssoc = octMulF(octMulF(e1, e2), e4)[7] !== octMulF(e1, octMulF(e2, e4))[7];

  return {
    ok:
      multNormHoldsAllThree && splitBreaksPos && splitHasZeroDivisors && dualBreaksFaithful &&
      complexPosFaithful && realSatisfiesAllButDim2 && hBreaksComm && hIsAssoc && oBreaksAssoc,
  };
}
