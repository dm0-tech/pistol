// Workstream 1 (Epic 3): Guarded hinge toy model (OP-13 x OP-21 x OP-22).
//
// Machine-computes:
// 1. Heyting algebra structure on Omega(m) = {0,...,m} and internal Lob rule
//    (later(p) => p) = p at every stage m <= n in finite truncations S_n of
//    the topos of trees.
// 2. Exhaustive enumeration of all idempotent operators (monotone and arbitrary)
//    on Omega(m) (m = 2, 3, 4) and all natural Lawvere-Tierney topologies on
//    Omega in S_n (n = 2, 3, 4), confirming that every non-degenerate idempotent
//    operator refutes Lob's rule, and locating `later` relative to LT topologies
//    (including its exact non-commuting atomic-LT factorization j_0 o ... o j_{n-1}).
// 3. Explicit verification in S_2 that flat, sharp, and shape refute Lob on
//    Sub(*), that flat admits no internal extension Omega -> Omega, and that the
//    object-level composite sharp(shape(X)) is naturally isomorphic to later(X)
//    while shape(sharp(X)) ~= *.
// 4. Pointed finite truncations S_{n,*} (n = 2, 3, 4): exhaustive search within
//    explicit size caps for solutions X ~= F(later X, later X) for reduced causal
//    mixed-variance functors (id, wedge, prod, smash, pointed internal hom),
//    a smash-hom adjunction check, a non-causal reduced counterexample, non-reduced
//    S^0 v later X ~= (Omega, top), and |Aut_{S_n}(Omega)| = 2 (identity below
//    top stage, so |Aut_{PSh(omega)}(Omega)| = 1) vs. |Aut_*(Omega, top)| = 1.
// 5. Preflight validators and known-bad mutation rejections.

import { omegaValues, restrictTruth, laterTruth } from './guarded.mjs';
import {
  obj as sObj, terminal, subobjects, testFamily, flat as sFlat, sharp as sSharp,
  shape as sShape, isomorphic as sIsomorphic,
} from './sierpinski.mjs';

// ---- 1. Heyting algebra on Omega(m) = {0, ..., m} --------------------------

export const heytingImplies = (a, b, stage) => (a <= b ? stage : b);

export function impliesIsNatural(topStage) {
  for (let stage = 2; stage <= topStage; stage += 1) {
    for (const a of omegaValues(stage)) {
      for (const b of omegaValues(stage)) {
        const lhs = restrictTruth(heytingImplies(a, b, stage), stage - 1);
        const rhs = heytingImplies(
          restrictTruth(a, stage - 1),
          restrictTruth(b, stage - 1),
          stage - 1,
        );
        if (lhs !== rhs) return false;
      }
    }
  }
  return true;
}

// Strong internal Lob equality: (later(p) => p) === p on Omega(m).
export function strongLobHoldsAt(stage) {
  return omegaValues(stage).every(
    (p) => heytingImplies(laterTruth(p, stage), p, stage) === p,
  );
}

// Weak Lob rule for an arbitrary operator j : Omega(m) -> Omega(m):
// for all p, if j(p) <= p then p === m (top).
export function validatesLobRule(op, stage) {
  return omegaValues(stage).every((p) => !(op(p) <= p) || p === stage);
}

// Internal Lob axiom: for all p, (j(p) => p) <= p (equivalently (j(p) => p) => p === top).
export function validatesInternalLob(op, stage) {
  return omegaValues(stage).every(
    (p) => heytingImplies(op(p), p, stage) <= p,
  );
}

// ---- 2. Exhaustive operators on Omega(m) & natural LT topologies on S_n ----

export function allFunctionsOnOmega(stage) {
  const size = stage + 1;
  const total = size ** size;
  const result = [];
  for (let code = 0; code < total; code += 1) {
    const table = new Array(size);
    let rem = code;
    for (let x = 0; x < size; x += 1) {
      table[x] = rem % size;
      rem = Math.floor(rem / size);
    }
    result.push(table);
  }
  return result;
}

export const isMonotone = (table) => {
  for (let i = 0; i < table.length - 1; i += 1) {
    if (table[i] > table[i + 1]) return false;
  }
  return true;
};

export const isIdempotent = (table) =>
  table.every((val) => table[val] === val);

export const isInflationary = (table) =>
  table.every((val, x) => val >= x);

export const isDeflationary = (table) =>
  table.every((val, x) => val <= x);

export const isConstantTop = (table, stage) =>
  table.every((val) => val === stage);

export const isLTAtStage = (table, stage) =>
  isMonotone(table) &&
  isIdempotent(table) &&
  isInflationary(table) &&
  table[stage] === stage;

// Enumerate all idempotents (both arbitrary and monotone) on Omega(m) and check Lob compatibility.
export function analyzeIdempotentsAtStage(stage) {
  const all = allFunctionsOnOmega(stage);
  const allIdempotents = all.filter(isIdempotent);
  const monotoneIdempotents = allIdempotents.filter(isMonotone);
  const ltOperators = monotoneIdempotents.filter((t) => isLTAtStage(t, stage));
  const inflationaryIdempotents = monotoneIdempotents.filter(isInflationary);
  const deflationaryIdempotents = monotoneIdempotents.filter(isDeflationary);

  const allLobRuleSurvivors = allIdempotents.filter((t) =>
    validatesLobRule((x) => t[x], stage),
  );
  const allInternalLobSurvivors = allIdempotents.filter((t) =>
    validatesInternalLob((x) => t[x], stage),
  );
  const lobRuleSurvivors = monotoneIdempotents.filter((t) =>
    validatesLobRule((x) => t[x], stage),
  );
  const internalLobSurvivors = monotoneIdempotents.filter((t) =>
    validatesInternalLob((x) => t[x], stage),
  );

  return {
    stage,
    totalFunctions: all.length,
    allIdempotentCount: allIdempotents.length,
    monotoneIdempotentCount: monotoneIdempotents.length,
    ltCount: ltOperators.length,
    inflationaryIdempotentCount: inflationaryIdempotents.length,
    deflationaryIdempotentCount: deflationaryIdempotents.length,
    // Every idempotent (monotone or not) validating Lob (weak or internal) must be constant top.
    allLobRuleSurvivorsAllConstantTop: allLobRuleSurvivors.every((t) =>
      isConstantTop(t, stage),
    ),
    allInternalLobSurvivorsAllConstantTop: allInternalLobSurvivors.every((t) =>
      isConstantTop(t, stage),
    ),
    allLobRuleSurvivorCount: allLobRuleSurvivors.length,
    allInternalLobSurvivorCount: allInternalLobSurvivors.length,
    lobRuleSurvivorsAllConstantTop: lobRuleSurvivors.every((t) =>
      isConstantTop(t, stage),
    ),
    internalLobSurvivorsAllConstantTop: internalLobSurvivors.every((t) =>
      isConstantTop(t, stage),
    ),
    lobRuleSurvivorCount: lobRuleSurvivors.length,
    internalLobSurvivorCount: internalLobSurvivors.length,
    deflationarySurvivorsCount: deflationaryIdempotents.filter((t) =>
      validatesLobRule((x) => t[x], stage),
    ).length,
  };
}

// Check whether a family of stage maps tables[1..n] is a natural endomorphism
// Omega -> Omega in S_n.
export function isNaturalOmegaEndo(tables, topStage) {
  if (!Array.isArray(tables) || tables.length !== topStage + 1) return false;
  for (let m = 1; m <= topStage; m += 1) {
    if (!Array.isArray(tables[m]) || tables[m].length !== m + 1) return false;
    for (let x = 0; x <= m; x += 1) {
      const v = tables[m][x];
      if (!Number.isInteger(v) || v < 0 || v > m) return false;
    }
  }
  for (let m = 2; m <= topStage; m += 1) {
    for (let x = 0; x <= m; x += 1) {
      const lhs = restrictTruth(tables[m][x], m - 1);
      const rhs = tables[m - 1][restrictTruth(x, m - 1)];
      if (lhs !== rhs) return false;
    }
  }
  return true;
}

// Enumerate all natural Lawvere-Tierney topologies j : Omega -> Omega in S_n.
export function allNaturalLTTopologies(topStage) {
  const stageCandidates = [null];
  for (let m = 1; m <= topStage; m += 1) {
    stageCandidates.push(
      allFunctionsOnOmega(m).filter((t) => isLTAtStage(t, m)),
    );
  }

  const results = [];
  const current = new Array(topStage + 1).fill(null);

  function search(m) {
    if (m > topStage) {
      results.push(current.map((t) => (t ? [...t] : null)));
      return;
    }
    for (const table of stageCandidates[m]) {
      if (m >= 2) {
        let natural = true;
        for (let x = 0; x <= m; x += 1) {
          if (
            restrictTruth(table[x], m - 1) !==
            current[m - 1][restrictTruth(x, m - 1)]
          ) {
            natural = false;
            break;
          }
        }
        if (!natural) continue;
      }
      current[m] = table;
      search(m + 1);
    }
  }

  search(1);
  return results;
}

export function laterOmegaTables(topStage) {
  const tables = [null];
  for (let m = 1; m <= topStage; m += 1) {
    tables.push(omegaValues(m).map((x) => laterTruth(x, m)));
  }
  return tables;
}

// Compare `later` against natural Lawvere-Tierney topologies in S_n:
// - find all natural LT topologies j <= later pointwise at every stage;
// - compute their pointwise join and compare to `later`;
// - compute the smallest LT topology >= all of them (join in the topology lattice).
export function analyzeLaterVsLTTopologies(topStage) {
  const allLT = allNaturalLTTopologies(topStage);
  const later = laterOmegaTables(topStage);

  const leq = (a, b) => {
    for (let m = 1; m <= topStage; m += 1) {
      for (let x = 0; x <= m; x += 1) {
        if (a[m][x] > b[m][x]) return false;
      }
    }
    return true;
  };

  const eq = (a, b) => leq(a, b) && leq(b, a);

  const belowLater = allLT.filter((j) => leq(j, later));

  // Pointwise join of all LT topologies below `later`.
  const pointwiseJoin = [null];
  for (let m = 1; m <= topStage; m += 1) {
    const row = [];
    for (let x = 0; x <= m; x += 1) {
      row.push(Math.max(...belowLater.map((j) => j[m][x])));
    }
    pointwiseJoin.push(row);
  }

  // Join in the lattice of LT topologies = smallest LT topology >= pointwiseJoin.
  const upperBounds = allLT.filter((j) => leq(pointwiseJoin, j));
  const latticeJoin = upperBounds.find((u) =>
    upperBounds.every((v) => leq(u, v)),
  );
  const constantTop = [null];
  for (let m = 1; m <= topStage; m += 1) {
    constantTop.push(omegaValues(m).map(() => m));
  }

  return {
    topStage,
    totalNaturalLT: allLT.length,
    laterIsNatural: isNaturalOmegaEndo(later, topStage),
    laterIsLT: allLT.some((j) => eq(j, later)),
    belowLaterCount: belowLater.length,
    pointwiseJoinEqualsLater: eq(pointwiseJoin, later),
    latticeJoinIsDegenerateTop: Boolean(latticeJoin && eq(latticeJoin, constantTop)),
    // Check whether any non-degenerate natural LT topology validates Lob at every stage.
    nonDegenerateLTValidatingLob: allLT.filter(
      (j) =>
        !eq(j, constantTop) &&
        Array.from({ length: topStage }, (_, idx) => idx + 1).every((m) =>
          validatesLobRule((x) => j[m][x], m),
        ),
    ).length,
  };
}

// ---- 3. Cohesive modalities flat, sharp, shape in S_2 on Omega(2) ----------
// Computed directly from examples/src/sierpinski.mjs on the three subobjects
// of the terminal object * = (1 -> 1):
//   0 ('never') = (∅ -> ∅), 1 ('later') = (∅ -> 1), 2 ('now') = (1 -> 1).
export function s2ModalitiesOnGlobalTruth() {
  const subs = subobjects(terminal).map((sub) => {
    const xi = {};
    for (const x of sub.S0) xi[x] = terminal.xi[x];
    const presheaf = sObj(sub.S0, sub.S1, xi);
    const val = sub.S0.length + sub.S1.length; // 0 = (0,0), 1 = (0,1), 2 = (1,1)
    return { val, presheaf };
  });
  subs.sort((a, b) => a.val - b.val);

  const computeTable = (modalityFn) =>
    subs.map(({ presheaf }) => {
      const image = modalityFn(presheaf);
      const match = subs.find((s) => sIsomorphic(image, s.presheaf));
      if (!match) {
        throw new Error('Modality image of subobject of * failed to match Sub(*)');
      }
      return match.val;
    });

  const flatOp = computeTable(sFlat);
  const sharpOp = computeTable(sSharp);
  const shapeOp = computeTable(sShape);

  return {
    flat: {
      table: flatOp,
      idempotent: isIdempotent(flatOp),
      deflationary: isDeflationary(flatOp),
      validatesLobRule: validatesLobRule((x) => flatOp[x], 2),
      validatesInternalLob: validatesInternalLob((x) => flatOp[x], 2),
    },
    sharp: {
      table: sharpOp,
      idempotent: isIdempotent(sharpOp),
      inflationary: isInflationary(sharpOp),
      validatesLobRule: validatesLobRule((x) => sharpOp[x], 2),
      validatesInternalLob: validatesInternalLob((x) => sharpOp[x], 2),
    },
    shape: {
      table: shapeOp,
      idempotent: isIdempotent(shapeOp),
      inflationary: isInflationary(shapeOp),
      validatesLobRule: validatesLobRule((x) => shapeOp[x], 2),
      validatesInternalLob: validatesInternalLob((x) => shapeOp[x], 2),
    },
    sharpJoinShapeEqualsLaterAtStage2: [0, 1, 2].every(
      (x) => Math.max(sharpOp[x], shapeOp[x]) === laterTruth(x, 2),
    ),
    sharpAfterShapeEqualsLaterOnSubTerminal: [0, 1, 2].every(
      (x) => sharpOp[shapeOp[x]] === laterTruth(x, 2),
    ),
    shapeAfterSharpEqualsTopOnSubTerminal: [0, 1, 2].every(
      (x) => shapeOp[sharpOp[x]] === 2,
    ),
    // Exhaustive check: flat = [0, 0, 2] on Sub(*) admits NO natural extension Omega -> Omega in S_2.
    flatAdmitsNaturalOmegaExtension: allFunctionsOnOmega(1).some((stage1) =>
      isNaturalOmegaEndo([null, stage1, flatOp], 2),
    ),
  };
}

// Positive cohesive factorization in S_2 on objects (sierpinski.mjs testFamily, 11 objects):
// Under W-0002's dictionary X_0 = X(2), X_1 = X(1), the later endofunctor is
// later(X) = (X_1 -> 1). Check that sharp(shape(X)) ~= later(X) and shape(sharp(X)) ~= *.
export function s2CohesiveFactorizationOnObjects() {
  const family = testFamily();
  const laterS2 = (X) => {
    const xi = {};
    for (const x of X.X1) xi[x] = '*';
    return sObj(X.X1, ['*'], xi);
  };
  let sharpAfterShapeMatchesLater = true;
  let shapeAfterSharpMatchesTerminal = true;
  for (const X of family) {
    if (!sIsomorphic(sSharp(sShape(X)), laterS2(X))) {
      sharpAfterShapeMatchesLater = false;
    }
    if (!sIsomorphic(sShape(sSharp(X)), terminal)) {
      shapeAfterSharpMatchesTerminal = false;
    }
  }
  return {
    objectsChecked: family.length,
    sharpAfterShapeMatchesLater,
    shapeAfterSharpMatchesTerminal,
  };
}

// Atomic Lawvere-Tierney factorization of `later` in S_n (n >= 2):
// For each k in {0, ..., n-1}, let j_k be the atomic natural LT topology fixing
// {0..n} \ {k} (sending k -> k+1 at top stage, truncated to min(m, j_k(x)) at stage m).
// Then on Omega(m) for all 1 <= m <= n:
//   (j_0 o j_1 o ... o j_{n-1})(x) = later(x, m),
// while the two extremal cohesive LT topologies sharp_n (0..n-1 -> n-1, n -> n)
// and shape_n (0 -> 0, 1..n -> n) satisfy (sharp_n o shape_n)(x) = later^{n-1}(x).
export function atomicLTCompositeEqualsLater(topStage) {
  const atomicAtStage = (k, m, x) => {
    const topVal = x === k ? k + 1 : x;
    return Math.min(m, topVal);
  };
  const atomicTables = [];
  for (let k = 0; k < topStage; k += 1) {
    const tables = [null];
    for (let m = 1; m <= topStage; m += 1) {
      tables.push(omegaValues(m).map((x) => atomicAtStage(k, m, x)));
    }
    atomicTables.push(tables);
  }
  const allAtomicAreNaturalLT = atomicTables.every(
    (tables) =>
      isNaturalOmegaEndo(tables, topStage) &&
      tables.slice(1).every((t, idx) => isLTAtStage(t, idx + 1)),
  );
  // Ordered composite j_0 o j_1 o ... o j_{n-1} (apply j_{n-1} first, down to j_0).
  let compositeEqualsLaterAllStages = true;
  for (let m = 1; m <= topStage; m += 1) {
    for (let x = 0; x <= m; x += 1) {
      let cur = x;
      for (let k = topStage - 1; k >= 0; k -= 1) {
        cur = atomicTables[k][m][cur];
      }
      if (cur !== laterTruth(x, m)) {
        compositeEqualsLaterAllStages = false;
      }
    }
  }
  // Extremal cohesive LT topologies on Omega(n):
  // sharp_n: fixes {n-1, n} (maps 0..n-1 -> n-1, n -> n);
  // shape_n: fixes {0, n}   (maps 0 -> 0, 1..n -> n).
  // Then sharp_n(shape_n(x)) = (x === 0 ? n - 1 : n) = later^{n-1}(x, n).
  const sharpTop = (x) => (x < topStage ? topStage - 1 : topStage);
  const shapeTop = (x) => (x === 0 ? 0 : topStage);
  const laterPow = (x, pow, m) => {
    let cur = x;
    for (let i = 0; i < pow; i += 1) cur = laterTruth(cur, m);
    return cur;
  };
  const sharpAfterShapeEqualsLaterPower = omegaValues(topStage).every(
    (x) => sharpTop(shapeTop(x)) === laterPow(x, topStage - 1, topStage),
  );
  return {
    stages: topStage,
    allAtomicAreNaturalLT,
    compositeEqualsLaterAllStages,
    sharpAfterShapeEqualsLaterPower,
  };
}

// ---- 4. Pointed finite truncations S_{n,*} ---------------------------------
// A pointed presheaf X in S_{n,*} is represented as:
// {
//   stages: n,
//   sizes: [null, s_1, ..., s_n],         // each s_m >= 1; elements are 0..s_m-1, basepoint 0
//   restrict: [null, null, r_2, ..., r_n] // r_m: array of length s_m, r_m[0] === 0
// }

export function validatePointedTree(X) {
  const errors = [];
  if (!X || !Number.isInteger(X.stages) || X.stages < 1) {
    return ['invalid stages count'];
  }
  const n = X.stages;
  if (!Array.isArray(X.sizes) || X.sizes.length !== n + 1) {
    errors.push('sizes array length mismatch');
  }
  if (!Array.isArray(X.restrict) || X.restrict.length !== n + 1) {
    errors.push('restrict array length mismatch');
  }
  if (errors.length > 0) return errors;

  for (let m = 1; m <= n; m += 1) {
    if (!Number.isInteger(X.sizes[m]) || X.sizes[m] < 1) {
      errors.push(`stage ${m} size must be >= 1`);
    }
  }
  for (let m = 2; m <= n; m += 1) {
    const r = X.restrict[m];
    if (!Array.isArray(r) || r.length !== X.sizes[m]) {
      errors.push(`restrict[${m}] length mismatch`);
      continue;
    }
    if (r[0] !== 0) {
      errors.push(`restrict[${m}] does not preserve basepoint 0`);
    }
    for (let x = 0; x < r.length; x += 1) {
      if (!Number.isInteger(r[x]) || r[x] < 0 || r[x] >= X.sizes[m - 1]) {
        errors.push(`restrict[${m}][${x}] out of range`);
      }
    }
  }
  return errors;
}

export const isValidPointedTree = (X) => validatePointedTree(X).length === 0;

export function zeroPointedTree(n) {
  const sizes = [null];
  const restrict = [null, null];
  for (let m = 1; m <= n; m += 1) sizes.push(1);
  for (let m = 2; m <= n; m += 1) restrict.push([0]);
  return { stages: n, sizes, restrict };
}

export function constantS0Tree(n) {
  const sizes = [null];
  const restrict = [null, null];
  for (let m = 1; m <= n; m += 1) sizes.push(2);
  for (let m = 2; m <= n; m += 1) restrict.push([0, 1]);
  return { stages: n, sizes, restrict };
}

// Omega pointed at top (element m at stage m mapped to index 0 via x -> m - x).
export function omegaPointedAtTop(n) {
  const sizes = [null];
  const restrict = [null, null];
  for (let m = 1; m <= n; m += 1) sizes.push(m + 1);
  for (let m = 2; m <= n; m += 1) {
    const r = [];
    for (let idx = 0; idx <= m; idx += 1) {
      const truthVal = m - idx;
      const restrictedVal = restrictTruth(truthVal, m - 1);
      r.push(m - 1 - restrictedVal);
    }
    restrict.push(r);
  }
  return { stages: n, sizes, restrict };
}

// Later endofunctor on S_{n,*}: (later X)(1) = 1, (later X)(m) = X(m-1).
export function laterPointedTree(X) {
  const n = X.stages;
  const sizes = [null, 1];
  const restrict = [null, null];
  for (let m = 2; m <= n; m += 1) {
    sizes.push(X.sizes[m - 1]);
    if (m === 2) {
      restrict.push(new Array(X.sizes[1]).fill(0));
    } else {
      restrict.push([...X.restrict[m - 1]]);
    }
  }
  return { stages: n, sizes, restrict };
}

// Causal reduced (mixed-variance) functors on S_{n,*}:

function assertSameStages(A, B, name) {
  if (A.stages !== B.stages) {
    throw new Error(`${name}: stage mismatch (${A.stages} vs ${B.stages})`);
  }
}

export const idFunctor = (Y) => ({
  stages: Y.stages,
  sizes: [...Y.sizes],
  restrict: Y.restrict.map((r) => (r ? [...r] : null)),
});

export function wedgeFunctor(A, B) {
  assertSameStages(A, B, 'wedgeFunctor');
  const n = A.stages;
  const sizes = [null];
  const restrict = [null, null];
  // Indexing: 0 = basepoint; 1..sA-1 = A\{0}; sA..sA+sB-2 = B\{0}.
  for (let m = 1; m <= n; m += 1) {
    sizes.push(A.sizes[m] + B.sizes[m] - 1);
  }
  for (let m = 2; m <= n; m += 1) {
    const sA = A.sizes[m];
    const sB = B.sizes[m];
    const sAprev = A.sizes[m - 1];
    const r = [0];
    for (let a = 1; a < sA; a += 1) {
      r.push(A.restrict[m][a]);
    }
    for (let b = 1; b < sB; b += 1) {
      const rb = B.restrict[m][b];
      r.push(rb === 0 ? 0 : sAprev - 1 + rb);
    }
    restrict.push(r);
  }
  return { stages: n, sizes, restrict };
}

export function prodFunctor(A, B) {
  assertSameStages(A, B, 'prodFunctor');
  const n = A.stages;
  const sizes = [null];
  const restrict = [null, null];
  for (let m = 1; m <= n; m += 1) {
    sizes.push(A.sizes[m] * B.sizes[m]);
  }
  for (let m = 2; m <= n; m += 1) {
    const r = [];
    for (let a = 0; a < A.sizes[m]; a += 1) {
      for (let b = 0; b < B.sizes[m]; b += 1) {
        r.push(A.restrict[m][a] * B.sizes[m - 1] + B.restrict[m][b]);
      }
    }
    restrict.push(r);
  }
  return { stages: n, sizes, restrict };
}

export function smashFunctor(A, B) {
  assertSameStages(A, B, 'smashFunctor');
  const n = A.stages;
  const sizes = [null];
  const restrict = [null, null];
  // Indexing: 0 = basepoint (all (a,0) and (0,b)); 1 + (a-1)*(sB-1) + (b-1) for a>=1, b>=1.
  for (let m = 1; m <= n; m += 1) {
    sizes.push((A.sizes[m] - 1) * (B.sizes[m] - 1) + 1);
  }
  for (let m = 2; m <= n; m += 1) {
    const r = [0];
    for (let a = 1; a < A.sizes[m]; a += 1) {
      for (let b = 1; b < B.sizes[m]; b += 1) {
        const ra = A.restrict[m][a];
        const rb = B.restrict[m][b];
        if (ra === 0 || rb === 0) {
          r.push(0);
        } else {
          r.push(1 + (ra - 1) * (B.sizes[m - 1] - 1) + (rb - 1));
        }
      }
    }
    restrict.push(r);
  }
  return { stages: n, sizes, restrict };
}

// Enumerate all pointed natural transformations A|_{<=m} -> B|_{<=m}.
export function pointedNaturalMaps(A, B, maxStage = A.stages) {
  const maps = [];
  const current = new Array(maxStage + 1).fill(null);

  function enumerateStage(m) {
    if (m > maxStage) {
      maps.push(current.map((f) => (f ? [...f] : null)));
      return;
    }
    const sA = A.sizes[m];
    const sB = B.sizes[m];
    const f = new Array(sA).fill(0);

    function assignElement(x) {
      if (x === sA) {
        current[m] = f;
        enumerateStage(m + 1);
        return;
      }
      for (let y = 0; y < sB; y += 1) {
        if (m >= 2) {
          const lhs = B.restrict[m][y];
          const rhs = current[m - 1][A.restrict[m][x]];
          if (lhs !== rhs) continue;
        }
        f[x] = y;
        assignElement(x + 1);
      }
    }

    // f[0] === 0 is fixed by basepoint preservation.
    assignElement(1);
  }

  enumerateStage(1);
  return maps;
}

// True pointed internal hom [A, B]_* in S_{n,*}:
// [A, B]_*(m) = Hom_{S_{m,*}}(A|_{<=m}, B|_{<=m}), basepoint = constant zero map,
// restriction = truncation from stage m to stage m-1.
export function pointedInternalHom(A, B) {
  assertSameStages(A, B, 'pointedInternalHom');
  const n = A.stages;
  const stageMaps = [null];
  const mapKey = (nat, m) =>
    nat
      .slice(1, m + 1)
      .map((arr) => arr.join(','))
      .join('|');

  const keyToIdx = [null];
  const sizes = [null];
  const restrict = [null, null];

  for (let m = 1; m <= n; m += 1) {
    const raw = pointedNaturalMaps(A, B, m);
    // Ensure index 0 is the constant-zero natural transformation.
    const zeroIdx = raw.findIndex((nat) =>
      nat.slice(1, m + 1).every((arr) => arr.every((v) => v === 0)),
    );
    if (zeroIdx > 0) {
      const [z] = raw.splice(zeroIdx, 1);
      raw.unshift(z);
    }
    stageMaps.push(raw);
    sizes.push(raw.length);
    const indexMap = new Map();
    raw.forEach((nat, idx) => indexMap.set(mapKey(nat, m), idx));
    keyToIdx.push(indexMap);
  }

  for (let m = 2; m <= n; m += 1) {
    const r = stageMaps[m].map((nat) =>
      keyToIdx[m - 1].get(mapKey(nat, m - 1)),
    );
    restrict.push(r);
  }

  return { stages: n, sizes, restrict };
}

// Exact isomorphism and automorphism counting (pointed or unpointed).
export function countIsomorphisms(X, Y, pointed = true) {
  if (X.stages !== Y.stages) return 0;
  const n = X.stages;
  for (let m = 1; m <= n; m += 1) {
    if (X.sizes[m] !== Y.sizes[m]) return 0;
  }

  const phi = new Array(n + 1).fill(null);
  let count = 0;

  function stageSearch(m) {
    if (m > n) {
      count += 1;
      return;
    }
    const sz = X.sizes[m];
    const map = new Array(sz).fill(-1);
    const used = new Array(sz).fill(false);

    function assign(x) {
      if (x === sz) {
        phi[m] = map;
        stageSearch(m + 1);
        return;
      }
      for (let y = 0; y < sz; y += 1) {
        if (used[y]) continue;
        if (m >= 2) {
          if (Y.restrict[m][y] !== phi[m - 1][X.restrict[m][x]]) continue;
        }
        map[x] = y;
        used[y] = true;
        assign(x + 1);
        used[y] = false;
      }
    }

    if (pointed) {
      map[0] = 0;
      used[0] = true;
      assign(1);
    } else {
      assign(0);
    }
  }

  stageSearch(1);
  return count;
}

export const isomorphicPointed = (X, Y) => countIsomorphisms(X, Y, true) > 0;
export const isomorphicUnpointed = (X, Y) => countIsomorphisms(X, Y, false) > 0;

// Unpointed 1 + later(X) for checking Omega ~= 1 + later(Omega).
export function onePlusLaterUnpointed(X) {
  const L = laterPointedTree(X);
  const n = X.stages;
  const sizes = [null];
  const restrict = [null, null];
  for (let m = 1; m <= n; m += 1) sizes.push(1 + L.sizes[m]);
  for (let m = 2; m <= n; m += 1) {
    // 0 is the added constant 1 (maps 0 -> 0); 1..sL are shifted L elements.
    const r = [0];
    for (let x = 0; x < L.sizes[m]; x += 1) {
      r.push(1 + L.restrict[m][x]);
    }
    restrict.push(r);
  }
  return { stages: n, sizes, restrict };
}

// Enumerate all pointed presheaves in S_{n,*} whose stage-m size lies in
// [1..cap(m)] (where maxSizes is either a uniform integer or a 1-indexed array
// [null, c_1, ..., c_n]), deduplicated up to pointed isomorphism.
export function enumeratePointedTreesUpToCap(n, maxSizes) {
  const stageCap = (m) => (Array.isArray(maxSizes) ? maxSizes[m] : maxSizes);
  const unique = [];

  function buildStage(m, sizes, restrict) {
    if (m > n) {
      const candidate = {
        stages: n,
        sizes: [...sizes],
        restrict: restrict.map((r) => (r ? [...r] : null)),
      };
      if (!unique.some((existing) => isomorphicPointed(existing, candidate))) {
        unique.push(candidate);
      }
      return;
    }

    const cap = stageCap(m);
    for (let sz = 1; sz <= cap; sz += 1) {
      sizes[m] = sz;
      if (m === 1) {
        buildStage(2, sizes, restrict);
      } else {
        const prevSz = sizes[m - 1];
        const r = new Array(sz).fill(0);
        const assignR = (x) => {
          if (x === sz) {
            restrict[m] = r;
            buildStage(m + 1, sizes, restrict);
            return;
          }
          for (let y = 0; y < prevSz; y += 1) {
            r[x] = y;
            assignR(x + 1);
          }
        };
        // r[0] === 0 fixed by pointedness.
        assignR(1);
      }
    }
  }

  buildStage(1, new Array(n + 1).fill(null), new Array(n + 1).fill(null));
  return unique;
}

export function findGuardedFixedPoints(n, maxSizes, functor) {
  const space = enumeratePointedTreesUpToCap(n, maxSizes);
  const solutions = space.filter((X) => {
    const rhs = functor(laterPointedTree(X));
    return isomorphicPointed(X, rhs);
  });
  return {
    stages: n,
    maxSizes,
    isoClassesChecked: space.length,
    solutions,
  };
}

// Compute the canonical iteration (F o later)^n(0) for any causal functor F.
export function iterateGuardedFromZero(n, functor) {
  let cur = zeroPointedTree(n);
  for (let i = 0; i < n; i += 1) {
    cur = functor(laterPointedTree(cur));
  }
  return cur;
}

// Non-causal reduced counterexample functor (left shift):
// (leftShift Y)(m) = Y(m + 1) for m < n, (leftShift Y)(n) = {*}.
// Clearly reduced (leftShift(0) = 0), but peeks at higher step-budget stage m + 1.
// Consequently leftShift(later(X)) recovers X|_{<= n-1} at stages 1..n-1 and {*} at n,
// breaking Theorem 2's uniqueness of X ~= 0!
export function nonCausalLeftShiftFunctor(Y) {
  const n = Y.stages;
  const sizes = [null];
  const restrict = [null, null];
  for (let m = 1; m < n; m += 1) sizes.push(Y.sizes[m + 1]);
  sizes.push(1);
  for (let m = 2; m < n; m += 1) restrict.push([...Y.restrict[m + 1]]);
  if (n >= 2) restrict.push([0]);
  return { stages: n, sizes, restrict };
}

// Verify every unpointed automorphism of Omega in S_n restricts to the identity
// on all stages 1..n-1 (proving that |Aut_{S_n}(Omega)| = 2 is a top-stage
// boundary artifact and |Aut_{PSh(omega)}(Omega)| = 1).
export function omegaAutsRestrictToIdentityBelowTop(n) {
  const X = omegaPointedAtTop(n);
  const phi = new Array(n + 1).fill(null);
  let totalAuts = 0;
  let allIdentityBelowTop = true;

  function stageSearch(m) {
    if (m > n) {
      totalAuts += 1;
      for (let k = 1; k < n; k += 1) {
        if (!phi[k].every((val, idx) => val === idx)) {
          allIdentityBelowTop = false;
        }
      }
      return;
    }
    const sz = X.sizes[m];
    const map = new Array(sz).fill(-1);
    const used = new Array(sz).fill(false);

    function assign(x) {
      if (x === sz) {
        phi[m] = [...map];
        stageSearch(m + 1);
        return;
      }
      for (let y = 0; y < sz; y += 1) {
        if (used[y]) continue;
        if (m >= 2 && X.restrict[m][y] !== phi[m - 1][X.restrict[m][x]]) continue;
        map[x] = y;
        used[y] = true;
        assign(x + 1);
        used[y] = false;
      }
    }
    assign(0);
  }

  stageSearch(1);
  return { stages: n, totalAuts, allIdentityBelowTop };
}

// Independently certify pointedInternalHom via the smash-hom adjunction:
// |Hom_{S_{n,*}}(Z ^ A, B)| === |Hom_{S_{n,*}}(Z, [A, B]_*)|.
export function verifySmashHomAdjunction(n, maxSize) {
  const objs = enumeratePointedTreesUpToCap(n, maxSize);
  let pairsChecked = 0;
  for (const A of objs) {
    for (const B of objs) {
      const homAB = pointedInternalHom(A, B);
      for (const Z of objs) {
        const lhs = pointedNaturalMaps(smashFunctor(Z, A), B, n).length;
        const rhs = pointedNaturalMaps(Z, homAB, n).length;
        if (lhs !== rhs) {
          return { ok: false, pairsChecked, objsCount: objs.length };
        }
        pairsChecked += 1;
      }
    }
  }
  return { ok: true, pairsChecked, objsCount: objs.length };
}
