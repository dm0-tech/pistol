// W-0007 / OP-17 real-rung pilot.
//
// Exact fixtures for S = R^2, V = Sym_2(R), q(A) = det(A), and the
// spinor square Q(s) = s s^T.  These checks distinguish what the square
// supplies (a null sheet relative to a trace orientation) from what an
// interpretation adds (future, execution, or an event).

const det2 = A => A[0][0] * A[1][1] - A[0][1] * A[1][0];
const trace2 = A => A[0][0] + A[1][1];
const neg2 = A => A.map(row => row.map(x => -x));
const add2 = (A, B) => A.map((row, i) => row.map((x, j) => x + B[i][j]));
const eq2 = (A, B) => A.every((row, i) => row.every((x, j) => x === B[i][j]));

const spinorSquare = ([a, b]) => [[a * a, a * b], [a * b, b * b]];

function isPositiveSemidefinite2(A) {
  return A[0][0] >= 0 && A[1][1] >= 0 && det2(A) >= 0;
}

export function checkRealSpinorSquareAndControls() {
  const spinors = [];
  for (let a = -2; a <= 2; a++) {
    for (let b = -2; b <= 2; b++) {
      if (a !== 0 || b !== 0) spinors.push([a, b]);
    }
  }

  const squaresArePositiveTraceNull = spinors.every(s => {
    const Q = spinorSquare(s);
    return det2(Q) === 0 && trace2(Q) > 0 && isPositiveSemidefinite2(Q);
  });

  // Sums of spinor squares lie in the positive-semidefinite causal cone.
  const sumsAreCausal = spinors.every((s, i) => {
    const t = spinors[(7 * i + 3) % spinors.length];
    return isPositiveSemidefinite2(add2(spinorSquare(s), spinorSquare(t)));
  });

  // The polarized bracket B(s,t) = (s t^T + t s^T)/2.
  // For e1,e2, 2B = [[0,1],[1,0]], so det(B) = -1/4: spacelike.
  const twiceMixedBracket = [[0, 1], [1, 0]];
  const mixedBracketDetTimesFour = det2(twiceMixedBracket);

  // Q_-(s)=-Q_+(s) selects the opposite trace sheet.  Negation on V
  // preserves det in dimension 2 and intertwines the two presentations.
  // Even a proper Lorentz map can do this if it reverses time: for
  // R=diag(1,-1), beta(A)=-R A R^T has determinant +1 as a map on V and
  // beta Q(s)=Q_-(Rs).  SO_0(2,1)/cone-preserving maps exclude it.
  const signControlIntertwinedByNegation = spinors.every(s => {
    const Q = spinorSquare(s);
    const minusQ = neg2(Q);
    return det2(minusQ) === det2(Q) && trace2(minusQ) < 0;
  });
  const properTimeReversingControl = spinors.every(([a, b]) => {
    const Q = spinorSquare([a, b]);
    const betaQ = [[-Q[0][0], Q[0][1]], [Q[1][0], -Q[1][1]]];
    return eq2(betaQ, neg2(spinorSquare([a, -b])));
  });
  const properVectorMapDeterminant = (-1) * 1 * (-1);

  // Merely reading one ternary relation in three directions does not
  // select a structure: a+b=c iff c-a=b iff c-b=a in both Z/2 and Z/3.
  const ternaryReadingsDoNotSelect = [2, 3].every(p => {
    const mod = n => ((n % p) + p) % p;
    for (let a = 0; a < p; a++) for (let b = 0; b < p; b++) for (let c = 0; c < p; c++) {
      const forward = mod(a + b) === c;
      if (forward !== (mod(c - a) === b) || forward !== (mod(c - b) === a)) return false;
    }
    return true;
  });

  return {
    ok:
      squaresArePositiveTraceNull &&
      sumsAreCausal &&
      mixedBracketDetTimesFour === -1 &&
      signControlIntertwinedByNegation &&
      properTimeReversingControl &&
      properVectorMapDeterminant === 1 &&
      ternaryReadingsDoNotSelect,
    spinorFixtures: spinors.length,
    mixedBracketDetTimesFour,
  };
}
