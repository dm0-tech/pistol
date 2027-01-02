// Executable examples: every finite-model claim marked ⚙ in the claim
// ledgers of spec/00-level-0.md, spec/01-level-1.md, and the draft
// spec/02-level-2.md, machine-computed.
// Run: node examples/run.mjs   (exits nonzero on any failure)

import {
  obj, initial, terminal, ya, homs, isomorphic,
  box0, circ0, boxOpen, circOpen, flat, sharp, circMax, disc, coDisc, gamma,
  jMinusOpen, subobjects, subsets, omega, chi, pullbackTrue, serializeSub,
  serializeMorphism, testFamily, countFunctions, pi0, shape, product,
} from './src/sierpinski.mjs';
import { allTopologies, named, topologyKey } from './src/topologies.mjs';
import {
  truncEmpty, truncPoint, truncDelta1, truncCircle, subPresheaves, truncDisc, truncCoDisc,
  truncIsomorphic, truncPi0, truncShape, truncFlat, truncProduct,
  truncValidationErrors, truncValid,
  truncPi0ProductComparisonIsBijective,
} from './src/sset.mjs';
import {
  finiteChainSieves, omegaValues, laterTruth, laterIsNatural,
  laterIsIdempotentAt, laterEndofunctorIsNotIdempotentWitness,
  repoOmegaMatchesTwoStageTree, twoStageLaterLabels,
} from './src/guarded.mjs';
import {
  perms, abelianizationOrder, signIsHomomorphism, imJAndEisenstein,
  e8CountByNorm, sigma, bP, orbits, invariantDimension, burnsideCount,
  heightCardinality, heightCardinalityByLoops, zetaNeg, chiAmalgam, harder, conjugacyClasses, cyclic, dihedral4,
  quaternion8, compose, inverse, pAdicHeightCardinality,
} from './src/stable.mjs';
import * as Oct from './src/octonions.mjs';
import * as ThreadP from './src/thread-p-updating.mjs';
import * as G2 from './src/g2roots.mjs';
import * as GuardedHinge from './src/guarded-hinge.mjs';
import * as LinearBridge from './src/linear-bridge.mjs';
import * as PostLob from './src/post-lob.mjs';
import * as IntrinsicBecoming from './src/intrinsic-becoming.mjs';
import * as OneSummitCone from './src/one-summit-cone.mjs';
import * as MixedStateBranes from './src/mixed-state-branes.mjs';
import * as CayleyDicksonReflection from './src/cayley-dickson-reflection.mjs';
import * as TrialitySummitTriple from './src/triality-summit-triple.mjs';
import * as ClassicalInterfaceSelection from './src/classical-interface-selection.mjs';
import * as ReadingBoundaryEnlargements from './src/reading-boundary-enlargements.mjs';
import * as HomotopyBridgeAndStabilization from './src/homotopy-bridge-and-stabilization.mjs';

const mode = process.argv[2] || 'all';
const MODES = ['core', 'exploratory', 'all'];
if (!MODES.includes(mode)) {
  console.error('Usage: node examples/run.mjs [core|exploratory|all]');
  process.exit(2);
}

let failures = 0;
let currentGroup = 'core';
const stats = {
  core: { checks: 0, failures: 0 },
  exploratory: { checks: 0, failures: 0 },
};
const enabled = group => mode === 'all' || mode === group;
function section(group, title) {
  currentGroup = group;
  if (enabled(group)) console.log(title);
}
function check(ledger, description, condition) {
  if (!enabled(currentGroup)) return;
  stats[currentGroup].checks++;
  const ok = typeof condition === 'function' ? condition() : condition;
  console.log(`${ok ? 'PASS' : 'FAIL'}  [${ledger}] ${description}`);
  if (!ok) {
    failures++;
    stats[currentGroup].failures++;
  }
}

const family = testFamily();
const sample = obj(['x', 'y'], ['p', 'q', 'r'], { x: 'p', y: 'p' });

const validationBases = [
  truncEmpty, truncPoint, truncDelta1(), truncCircle(), truncDisc(['a', 'b']),
  truncCoDisc(['a', 'b']),
];
const validationSamples = [
  ...validationBases,
  ...validationBases.flatMap(X => validationBases.map(Y => truncProduct(X, Y))),
];
const malformed = structuredClone(truncCoDisc(['a', 'b']));
malformed.d[2][0]['a|a|a'] = 'b|b';
const malformedErrors = truncValidationErrors(malformed);
check('MODEL', 'sSet preflight: all named/constructed fixtures satisfy the represented simplicial identities; a deliberately broken face identity is rejected',
  () => validationSamples.every(truncValid) &&
    malformedErrors.some(error => error.includes('face identity')));

section('core', '— spec/00-level-0.md —');

check('0.1/0.2', '𝒮: □₀X ≅ ∅ and ◯₀X ≅ ∗ for all 11 test objects',
  () => family.every(X => isomorphic(box0(X), initial) && isomorphic(circ0(X), terminal)));

check('0.2', '𝒮: Hom(∅, Y) and Hom(X, ∗) are singletons (adjunction triviality)',
  () => family.every(X => homs(initial, X).length === 1 && homs(X, terminal).length === 1));

check('0.5', '𝒮 nondegenerate: ∅ ≇ ∗ and ∅ has no global point',
  () => !isomorphic(initial, terminal) && homs(terminal, initial).length === 0);

check('0.7', '𝒮: ⊤ ≠ ⊥ as morphisms ∗ → Ω',
  () => {
    const top = chi({ S0: ['*'], S1: ['*'] }, terminal);
    const bot = chi({ S0: [], S1: [] }, terminal);
    return serializeMorphism(top) !== serializeMorphism(bot);
  });

check('0.10', '𝒮: Ω = (3 → 2) classifies — Sub(X) ↔ Hom(X, Ω) bijectively, both round trips, all 11 test objects',
  () => family.every(X => {
    const subs = subobjects(X);
    const maps = homs(X, omega);
    if (subs.length !== maps.length) return false;
    const subKeys = new Set(subs.map(serializeSub));
    // χ is injective into Hom(X, Ω) and pullback ∘ χ = id
    const chiKeys = new Set();
    for (const s of subs) {
      const m = chi(s, X);
      chiKeys.add(serializeMorphism(m));
      if (serializeSub(pullbackTrue(m, X)) !== serializeSub(s)) return false;
    }
    if (chiKeys.size !== subs.length) return false;
    // χ ∘ pullback = id on Hom(X, Ω), i.e. every map is the classifier of its pullback
    return maps.every(m => {
      const s = pullbackTrue(m, X);
      return subKeys.has(serializeSub(s)) &&
        serializeMorphism(chi(s, X)) === serializeMorphism(m);
    });
  }));

check('0.11', '𝒮 non-Boolean: [⊤,⊥] : ∗+∗ → Ω is not iso (Ω₀ has 3 elements, (∗+∗)₀ has 2)',
  () => {
    const twoPoints = obj(['t', 'b'], ['t', 'b'], { t: 't', b: 'b' }); // ∗+∗ pointwise
    return !isomorphic(twoPoints, omega);
  });

check('0.8/5.1', 'Set is Boolean at the bit: Ω_Set = subsets of 1, which number 2 = |1+1|; 𝒮 refuses this (see 0.11)',
  () => [...subsets(['*'])].length === 2);

check('5.3', 'sSet truncated: Ω₀ ≅ 2 — sub-presheaves of Δ[0] (truncated) number 2',
  () => subPresheaves(truncPoint).length === 2);

check('5.3', 'sSet truncated: Ω₁ ≅ 5 — sub-presheaves of Δ[1] (truncated) number 5',
  () => subPresheaves(truncDelta1()).length === 5);

check('5.3', 'sSet non-Boolean: (∗+∗)₁ = 2 ≠ 5 = Ω₁',
  () => {
    const coprodOfPoints = truncDisc(['s', 't']); // ∗+∗ = discrete on 2 points
    return coprodOfPoints.S[1].length === 2 &&
      subPresheaves(truncDelta1()).length === 5;
  });

section('core', '— spec/01-level-1.md —');

check('§2', '𝒮 dictionary: y a ≅ (∅ → 1) and y b ≅ ∗',
  () => isomorphic(ya, obj([], ['1'], {})) && isomorphic(terminal, coDisc(['s'])));

check('1.1/1.2', '𝒮: ♭X = (X₀ = X₀), ♯X = (X₀ → 1); adjunction ♭ ⊣ ♯ — |Hom(♭X, Y)| = |Hom(X, ♯Y)| = |X₀ → Y₀| for all 121 pairs',
  () => family.every(X => family.every(Y =>
    homs(flat(X), Y).length === homs(X, sharp(Y)).length &&
    homs(flat(X), Y).length === countFunctions(X.X0, Y.X0))));

check('1.1', '𝒮: triple adjunctions Disc ⊣ Γ ⊣ coDisc — |Hom(Disc S, X)| = |S → Γ X| and |Hom(X, coDisc S)| = |Γ X → S|',
  () => {
    const sets = [[], ['s'], ['s', 't']];
    return family.every(X => sets.every(S =>
      homs(disc(S), X).length === countFunctions(S, gamma(X)) &&
      homs(X, coDisc(S)).length === countFunctions(gamma(X), S)));
  });

check('1.1', '𝒮: Disc and coDisc fully faithful — Γ Disc S ≅ S ≅ Γ coDisc S and hom-sets match',
  () => {
    const sets = [[], ['s'], ['s', 't']];
    return sets.every(S => sets.every(T =>
      homs(disc(S), disc(T)).length === countFunctions(S, T) &&
      homs(coDisc(S), coDisc(T)).length === countFunctions(S, T)));
  });

check('1.2', '𝒮: ♭ and ♯ idempotent — ♭♭X ≅ ♭X and ♯♯X ≅ ♯X for all 11 test objects',
  () => family.every(X => isomorphic(flat(flat(X)), flat(X)) &&
    isomorphic(sharp(sharp(X)), sharp(X))));

check('1.4', '𝒮: companion clause ♭∗ ≅ ∗',
  () => isomorphic(flat(terminal), terminal));

check('1.6', 'exactly 4 Grothendieck topologies on {a → b}, enumerated from the axioms; they are J_triv, J_open, J_closed, J_all',
  () => {
    const all = allTopologies().map(topologyKey).sort();
    const expected = Object.values(named).map(topologyKey).sort();
    return all.length === 4 && JSON.stringify(all) === JSON.stringify(expected);
  });

check('1.7', '𝒮 open level: adjunctions i₋ ⊣ i* ⊣ Disc — |Hom((∅→S), X)| = |S → X₁| and |Hom(X, Disc S)| = |X₁ → S|',
  () => {
    const sets = [[], ['s'], ['s', 't']];
    return family.every(X => sets.every(S =>
      homs(jMinusOpen(S), X).length === countFunctions(S, X.X1) &&
      homs(X, disc(S)).length === countFunctions(X.X1, S)));
  });

check('1.7', 'diamond order: modal-image containments 0 ≺ open, 0 ≺ closed, both ≺ max; open/closed incomparable via witnesses',
  () => {
    const isDiscrete = X => isomorphic(flat(X), X);
    const openBoxModal = X => X.X0.length === 0;
    // ∅ is open-□-modal and discrete(=closed-□-modal); ∗ is open-◯- and closed-◯-modal
    const zeroInBoth = openBoxModal(initial) && isDiscrete(initial) &&
      isomorphic(circOpen(terminal), terminal) && isomorphic(sharp(terminal), terminal);
    // witnesses: y a = (∅→1) open-□-modal, not discrete; (2=2) discrete, not open-□-modal
    const two = disc(['s', 't']);
    const incomparable = openBoxModal(ya) && !isDiscrete(ya) &&
      isDiscrete(two) && !openBoxModal(two);
    return zeroInBoth && incomparable;
  });

check('1.9', '𝒮: ♯∅ ≅ (∅ → 1) ≇ ∅ — level 1 fails the primary clause',
  () => isomorphic(sharp(initial), ya) && !isomorphic(sharp(initial), initial));

check('1.9', '𝒮: open level — ◯_open ∅ ≅ ∅ but □_open ∗ ≅ (∅ → 1) ≇ ∗ (dual failure)',
  () => isomorphic(circOpen(initial), initial) &&
    isomorphic(boxOpen(terminal), ya) && !isomorphic(boxOpen(terminal), terminal));

check('1.10', 'both obstructions are the same object: ♯∅ ≅ □_open ∗ ≅ y a',
  () => isomorphic(sharp(initial), boxOpen(terminal)) &&
    isomorphic(boxOpen(terminal), ya));

check('1.13/§5.4', 'resolution (level order plus ◯ⱼ∅ ≅ ∅): resolving levels of 𝒮 = {open, max}, so 0̄_𝒮 = open',
  () => {
    const resolves = {
      trivial: isomorphic(circ0(initial), initial),
      open: isomorphic(circOpen(initial), initial),
      closed: isomorphic(sharp(initial), initial),
      max: isomorphic(circMax(initial), initial),
    };
    return !resolves.trivial && resolves.open && !resolves.closed && resolves.max;
  });

check('§5.4', 'co-resolution (□ⱼ∗ ≅ ∗) diverges from resolution in 𝒮: open resolves but does not co-resolve; closed co-resolves but does not resolve',
  () => {
    const companion = {
      open: isomorphic(boxOpen(terminal), terminal),
      closed: isomorphic(flat(terminal), terminal),
    };
    return !companion.open && companion.closed;
  });

check('1.11/§3', 'sSet truncated: ♯∅ ≅ ∅ and ♭∗ ≅ ∗ (both clauses hold, dims ≤ 2)',
  () => truncIsomorphic(truncCoDisc([]), truncEmpty) &&
    truncIsomorphic(truncDisc(['x']), truncPoint));

check('§3', 'sSet truncated: (coDisc S)_n = S^(n+1) — sizes for |S| = 2 are 2, 4, 8',
  () => {
    const cd = truncCoDisc(['a', 'b']);
    return cd.S[0].length === 2 && cd.S[1].length === 4 && cd.S[2].length === 8;
  });

section('core', '— spec/02-level-2.md —');

check('2.3', '𝒮: Π₀X = X₁ and ʃX = (X₁ = X₁); |Hom(ʃX,Y)| = |Hom(X,♭Y)| = |X₁ → Y₀| for all 121 pairs',
  () => family.every(X =>
    pi0(X).length === X.X1.length &&
    isomorphic(shape(X), disc(X.X1)) &&
    family.every(Y =>
      homs(shape(X), Y).length === homs(X, flat(Y)).length &&
      homs(shape(X), Y).length === countFunctions(X.X1, Y.X0))));

check('2.3', '𝒮: Π₀ preserves terminal objects and binary products on the 11-object family',
  () => pi0(terminal).length === 1 &&
    family.every(X => family.every(Y =>
      pi0(product(X, Y)).length === pi0(X).length * pi0(Y).length)));

check('2.3', '𝒮: ʃ and ♭ are idempotent with the same fixed objects on the 11-object family',
  () => family.every(X =>
    isomorphic(shape(shape(X)), shape(X)) &&
    isomorphic(flat(flat(X)), flat(X)) &&
    isomorphic(shape(X), X) === isomorphic(flat(X), X)));

check('2.5', '𝒮 cross-diamond witness: inner ʃ is ◯_open and inner ♭ is □_closed, not the two moments of one diamond vertex',
  () => family.every(X => isomorphic(shape(X), circOpen(X))) &&
    !isomorphic(shape(ya), boxOpen(ya)) &&
    !isomorphic(flat(ya), sharp(ya)));

check('2.4', 'sSet truncated: π₀(∅)=∅, π₀(Δ[0])=1, π₀(Δ[1])=1, and π₀(Disc 2)=2',
  () => truncPi0(truncEmpty).length === 0 &&
    truncPi0(truncPoint).length === 1 &&
    truncPi0(truncDelta1()).length === 1 &&
    truncPi0(truncDisc(['a', 'b'])).length === 2);

check('2.4', 'sSet truncated: canonical π₀(X×Y) → π₀X×π₀Y is bijective on named finite examples',
  () => {
    const samples = [truncEmpty, truncPoint, truncDelta1(), truncDisc(['a', 'b'])];
    return samples.every(X => samples.every(Y =>
      truncPi0ProductComparisonIsBijective(X, Y)));
  });

check('2.4', 'sSet truncated: shape and flat are idempotent on named finite examples and fix Disc 2',
  () => {
    const samples = [truncEmpty, truncPoint, truncDelta1(), truncDisc(['a', 'b'])];
    const D2 = truncDisc(['a', 'b']);
    return samples.every(X =>
      truncIsomorphic(truncShape(truncShape(X)), truncShape(X)) &&
      truncIsomorphic(truncFlat(truncFlat(X)), truncFlat(X))) &&
      truncIsomorphic(truncShape(D2), D2) && truncIsomorphic(truncFlat(D2), D2);
  });

section('exploratory', '— ordinary/homotopical semantic boundary —');

check('BOUNDARY', 'repository flat distinguishes point from Δ[1] by vertex count (their weak equivalence is source-backed, not computed here)',
  () => !truncIsomorphic(truncFlat(truncPoint), truncFlat(truncDelta1())));

check('BOUNDARY', 'point and truncated simplicial circle have the same π₀/shape, while the circle model contains one nondegenerate loop edge',
  () => {
    const circle = truncCircle();
    const degenerateEdges = new Set(Object.values(circle.s[0][0]));
    const nondegenerateEdges = circle.S[1].filter(edge => !degenerateEdges.has(edge));
    return truncPi0(circle).length === truncPi0(truncPoint).length &&
      truncIsomorphic(truncShape(circle), truncShape(truncPoint)) &&
      nondegenerateEdges.length === 1 &&
      circle.d[1][0][nondegenerateEdges[0]] === 'v' &&
      circle.d[1][1][nondegenerateEdges[0]] === 'v';
  });

section('exploratory', '— OP-13 bounded guarded-recursion check —');

check('OP-13', 'finite trees: independent sieve enumeration gives 3, 4, 5 Ω-values at stages 2, 3, 4',
  () => [2, 3, 4].every(stage =>
    finiteChainSieves(stage).length === omegaValues(stage).length &&
    finiteChainSieves(stage).length === stage + 1));

check('OP-13', 'two-stage tree dictionary is exactly repo Ω: stage 2 = X₀, stage 1 = X₁',
  () => repoOmegaMatchesTwoStageTree(omega));

check('OP-13', 'predicate later on Ω is natural and acts never → later → now → now',
  () => laterIsNatural(4) &&
    JSON.stringify(twoStageLaterLabels) ===
      JSON.stringify({ never: 'later', later: 'now', now: 'now' }));

check('OP-13', 'predicate later is non-idempotent; an object-level witness independently shows the later endofunctor is non-idempotent',
  () => [2, 3, 4].every(stage => !laterIsIdempotentAt(stage)) &&
    laterTruth(laterTruth(0, 2), 2) !== laterTruth(0, 2) &&
    laterEndofunctorIsNotIdempotentWitness());

section('exploratory', '— notes/no-nothing-no-thing.md (W-0014–W-0018) —');

check('W-0014', 'Σₙ^ab ≅ ℤ/2 for n = 2..6 (|Σₙ| / |[Σₙ,Σₙ]| = 2) and sign is a homomorphism — the finite shadow of π₁𝕊 = H₁(BΣ_∞) = ℤ/2',
  () => [2, 3, 4, 5, 6].every(n => abelianizationOrder(n) === 2 && signIsHomomorphism(n)) &&
    abelianizationOrder(1) === 1);

check('W-0016', '|im J| in stems 3, 7, 11, 15, 19 = 24, 240, 504, 480, 264 (denominator of B₂ₖ/4k)',
  () => JSON.stringify(imJAndEisenstein(5).map(r => Number(r.imJ))) ===
    JSON.stringify([24, 240, 504, 480, 264]));

check('W-0016', 'Eisenstein coefficient −4k/B₂ₖ equals ±|im J| exactly while the numerator of B₂ₖ/4k is ±1 (k ≤ 5), and first fails at k = 6 (691)',
  () => {
    const rows = imJAndEisenstein(6);
    const agree = r => r.eisenstein[1] === 1n &&
      (r.eisenstein[0] === r.imJ || r.eisenstein[0] === -r.imJ);
    return rows.slice(0, 5).every(r => agree(r) && (r.bOver4kNumerator === 1n || r.bOver4kNumerator === -1n)) &&
      !agree(rows[5]) && (rows[5].bOver4kNumerator === 691n || rows[5].bOver4kNumerator === -691n);
  });

check('W-0016', 'E8 lattice by enumeration: 240 roots (norm 2), 2160 = 240·σ₃(2) vectors of norm 4 — Θ_E8 = E₄ through q²',
  () => {
    const c = e8CountByNorm(4);
    return c.get(2) === 240 && c.get(4) === 2160 && 240 * sigma(3, 2) === 2160 &&
      c.get(2) === Number(imJAndEisenstein(2)[1].imJ);
  });

check('W-0016', 'Kervaire–Milnor from the same Bernoulli numbers: |bP₈|, |bP₁₂|, |bP₁₆| = 28, 992, 8128 (bP₈ generated by the boundary of the E8 plumbing)',
  () => bP(2) === 28n && bP(3) === 992n && bP(4) === 8128n);

check('W-0017', 'invariant priors: for Σ₃ and ℤ/4 on assorted finite G-sets, dim of G-invariant vectors = #orbits (union-find) = Burnside average of fixed points',
  () => {
    const S3 = perms(3);
    // Σ₃ acting on: {1,2,3}; on ordered pairs of distinct elements; on all 9 pairs; on 2-subsets
    const onPoints = g => g;
    const pairs = []; for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) pairs.push([a, b]);
    const pairIdx = (a, b) => a * 3 + b;
    const onPairs = g => pairs.map(([a, b]) => pairIdx(g[a], g[b]));
    const dist = pairs.filter(([a, b]) => a !== b);
    const distIdx = (a, b) => dist.findIndex(([x, y]) => x === a && y === b);
    const onDistinct = g => dist.map(([a, b]) => distIdx(g[a], g[b]));
    const cases = [[onPoints, 3], [onPairs, 9], [onDistinct, 6]];
    const s3ok = cases.every(([act, m]) => {
      const gens = S3.map(act);
      const o = orbits(gens, m);
      return o === invariantDimension(gens, m) && o === burnsideCount(S3, act);
    });
    // ℤ/4 rotating the 16 two-colourings of a 4-cycle: 6 necklaces
    const Z4 = [0, 1, 2, 3].map(r => [0, 1, 2, 3].map(i => (i + r) % 4));
    const colourings = [...Array(16).keys()];
    const act = g => colourings.map(c => {
      let d = 0; for (let i = 0; i < 4; i++) if (c >> i & 1) d |= 1 << g[i]; return d;
    });
    const gens = Z4.map(act);
    const z4ok = orbits(gens, 16) === 6 && invariantDimension(gens, 16) === 6 &&
      burnsideCount(Z4, act) === 6;
    return s3ok && z4ok;
  });

check('W-0018', 'homotopy cardinality |LⁿBG| = |Hom(ℤⁿ,G)|/|G| (= Z_DW(Tⁿ)) agrees with the loop recursion Σ_[g] |BC(g)|ₙ₋₁ for C₂, C₃, C₄, C₅, Σ₃, D₄, Q₈ and n = 0..3',
  () => {
    const groups = [cyclic(2), cyclic(3), cyclic(4), cyclic(5), perms(3), dihedral4(), quaternion8()];
    return groups.every(G => [0, 1, 2, 3].every(n => {
      const a = heightCardinality(G, compose, n), b = heightCardinalityByLoops(G, compose, inverse, n);
      return a[0] === b[0] && a[1] === b[1];
    }));
  });

check('W-0018', '|BCₚ|ₙ = pⁿ⁻¹ (p = 2, 3, 5; n = 0..3): 1/p at height 0 (Baez–Dolan weight), 1 at height 1, p at height 2',
  () => [2, 3, 5].every(p => [0, 1, 2, 3].every(n => {
    const [num, den] = heightCardinality(cyclic(p), compose, n);
    return n === 0 ? (num === 1n && den === BigInt(p)) : (den === 1n && num === BigInt(p) ** BigInt(n - 1));
  })));

check('W-0018', 'p-groups: height 1 gives |BG|₁ = 1; height 2 gives the number of conjugacy classes (= complex irreps): C₄ → 4, D₄ → 5, Q₈ → 5; p-adic and integral counts agree',
  () => [cyclic(4), dihedral4(), quaternion8()].every(G => {
    const [n1, d1] = heightCardinality(G, compose, 1);
    const [n2, d2] = heightCardinality(G, compose, 2);
    const q = pAdicHeightCardinality(G, compose, 2, 2);
    return n1 === 1n && d1 === 1n && d2 === 1n &&
      n2 === BigInt(conjugacyClasses(G, compose, inverse).length) && q[0] === n2 && q[1] === 1n;
  }) && [4, 5, 5].every((c, i) =>
    conjugacyClasses([cyclic(4), dihedral4(), quaternion8()][i], compose, inverse).length === c));

check('W-0018', 'non-p-group Σ₃ (red-leg correction): the integral count is 3 conjugacy classes, but the chromatic count at height 2 is 5/3 (p = 2) and 3/2 (p = 3); at height 1, BC₃ at p = 2 gives 1/3',
  () => {
    const S3 = perms(3);
    const eq = (a, n, d) => a[0] === BigInt(n) && a[1] === BigInt(d);
    return eq(heightCardinality(S3, compose, 2), 3, 1) &&
      eq(pAdicHeightCardinality(S3, compose, 2, 2), 5, 3) &&
      eq(pAdicHeightCardinality(S3, compose, 2, 3), 3, 2) &&
      eq(pAdicHeightCardinality(cyclic(3), compose, 1, 2), 1, 3);
  });

section('exploratory', '— notes/shadow-of-the-octonions.md (W-0021–W-0024) —');

check('W-0021', '𝕆 (Fano table) is a normed division algebra and alternative: |xy|² = |x|²|y|², (x,x,y) = (y,x,x) = 0 on 200 random integer octonions',
  () => {
    const r = Oct.rng(11);
    for (let t = 0; t < 200; t++) {
      const x = Oct.randomOct(r), y = Oct.randomOct(r);
      if (Oct.norm2(Oct.mul(x, y)) !== Oct.norm2(x) * Oct.norm2(y)) return false;
      if (Oct.norm2(Oct.associator(x, x, y)) !== 0 || Oct.norm2(Oct.associator(y, x, x)) !== 0) return false;
    }
    return true;
  });

check('W-0021', 'of the 35 coordinate 3-planes in Im 𝕆, exactly the 7 Fano lines are associative: associator 0 and |φ| = 1 there; associator ≠ 0 and φ = 0 on the other 28; each line closes into a copy of ℍ',
  () => {
    const ts = Oct.triples();
    const good = ts.every(t => {
      const [a, b, c] = t.map(Oct.basis);
      const assocZero = Oct.norm2(Oct.associator(a, b, c)) === 0;
      const ph = Oct.phi(a, b, c);
      return Oct.isFanoLine(t) ? (assocZero && Math.abs(ph) === 1) : (!assocZero && ph === 0);
    });
    const quaternionic = Oct.FANO.every(([a, b, c]) => {
      const [i, j, k] = [a, b, c].map(Oct.basis);
      const eq = (u, v) => u.every((x, n) => x === v[n]);
      return eq(Oct.mul(i, j), k) && eq(Oct.mul(j, k), i) && eq(Oct.mul(k, i), j) &&
        eq(Oct.mul(i, i), Oct.scale(-1, Oct.basis(0))) && eq(Oct.mul(Oct.mul(i, j), k), Oct.scale(-1, Oct.basis(0)));
    });
    return ts.length === 35 && ts.filter(Oct.isFanoLine).length === 7 && good && quaternionic;
  });

check('W-0021', 'Harvey–Lawson associator identity φ(x,y,z)² + ¼|[x,y,z]|² = |x∧y∧z|² on 300 random imaginary triples (so |φ| ≤ volume, with equality iff the associator vanishes)',
  () => {
    const r = Oct.rng(23);
    for (let t = 0; t < 300; t++) {
      const x = Oct.randomImag(r), y = Oct.randomImag(r), z = Oct.randomImag(r);
      const lhs = 4 * Oct.phi(x, y, z) ** 2 + Oct.norm2(Oct.associator(x, y, z));
      if (lhs !== 4 * Oct.gram3(x, y, z)) return false;
    }
    return true;
  });

check('W-0021', 'every 3-plane span{x, y, xy} (x, y imaginary) is associative: associator 0 and φ(x,y,xy)² = |x∧y∧xy|² (calibrated), 200 random pairs',
  () => {
    const r = Oct.rng(31);
    for (let t = 0; t < 200; t++) {
      const x = Oct.randomImag(r), y = Oct.randomImag(r), xy = Oct.mul(x, y);
      const xyIm = [0, ...xy.slice(1)];
      if (Oct.norm2(Oct.associator(x, y, xyIm)) !== 0) return false;
      if (Oct.phi(x, y, xyIm) ** 2 !== Oct.gram3(x, y, xyIm)) return false;
    }
    return true;
  });

check('W-0023', 'Hitchin open orbit: the stabilizer of φ in gl(7) has dimension 14, so the GL(7)-orbit has dimension 49 − 14 = 35 = dim Λ³ℝ⁷ (open); every derivation of 𝕆 annihilates φ, so stab(φ) = Der(𝕆) = 𝔤₂',
  () => Oct.phiStabilizerDimension() === 14 && Oct.derivationDimension() === 14 &&
    Oct.derivationsAnnihilatePhi());

check('W-0023', 'two open orbits (red-leg correction): φ has stabilizer 14 and definite B (compact G₂); 40 random integer 3-forms all have stabilizer 14 and nondegenerate B, and every one lands in the split orbit, signature (3,4) or (4,3): genericity does not pick compact G₂',
  () => {
    const f0 = Oct.formFromPhi(); const s0 = Oct.signature(Oct.bilinearB(f0));
    if (Oct.stabilizerDimension(f0) !== 14 || !(s0.pos === 7 || s0.neg === 7)) return false;
    const r = Oct.rng(5); let split = 0;
    for (let t = 0; t < 40; t++) {
      const f = Oct.randomForm(r); const sg = Oct.signature(Oct.bilinearB(f));
      if (Oct.stabilizerDimension(f) !== 14 || sg.pos + sg.neg !== 7) return false;
      if (sg.pos === 3 || sg.pos === 4) split++;
    }
    return split === 40;
  });

check('W-0024', 'S⁶: Der(𝕆) is 14-dim, the isotropy at e₁ is 8-dim (𝔰𝔲(3)), and its commutant on T_{e₁}S⁶ is span{I, J_𝕆} with J_𝕆² = −1 — so the only G₂-invariant almost complex structures are ±J_𝕆',
  () => {
    const r = Oct.s6InvariantComplexStructures();
    return r.derivations === 14 && r.isotropy === 8 && r.commutant === 2 && r.jSquaredIsMinusOne && r.commutantIsSpanIJ;
  });

check('W-0025', 'G₂ geometry (dimensions): the derivations fixing a unit (e₁) form an 8-dim algebra (identified as 𝔰𝔲(3), recalled), and those preserving the quaternion slice span{e₁,e₂,e₃} form a 6-dim algebra (𝔰𝔬(4), recalled), so the space of ℍ-slices is 14 − 6 = 8-dimensional',
  () => Oct.s6InvariantComplexStructures().isotropy === 8 && Oct.quaternionSliceStabilizerDimension() === 6);

check('W-0026', 'G₂ Coxeter picture: 12 roots (6 short, 6 long, length² ratio 3); Coxeter group dihedral of order 12 generated by two reflections whose product has order h = 6; 12 = rank·h roots, 14 = rank·(h+1) = 12 + 2 dimensions',
  () => { const r = G2.report(); return r.nRoots === 12 && r.nShort === 6 && r.nLong === 6 && r.weylOrder === 12 &&
    r.coxeterNumber === 6 && r.rootsTimesH === 12 && r.dimFormula === 14 && r.dim === 14; });

check('W-0026', 'the hexagram splits as 14 = 8 + 6: the long roots form a closed A₂ subsystem (SU(3), Weyl group S₃ of order 6), and the short roots fall into two W(A₂)-orbits of 3 weights each, summing to 0 and negatives of each other (3 ⊕ 3̄)',
  () => { const r = G2.report(); return r.longClosed && r.longIsA2 && r.weylA2Order === 6 && r.tripletPair; });

check('W-0027', 'SL₂(ℤ) ≅ ℤ/4 *_{ℤ/2} ℤ/6 has orbifold Euler characteristic (height-0 cardinality of BSL₂(ℤ)) 1/4 + 1/6 − 1/2 = −1/12 = ζ(−1), computed independently from B₂',
  () => { const a = chiAmalgam(4, 6, 2), z = zetaNeg(2); return a[0] === -1n && a[1] === 12n && z[0] === -1n && z[1] === 12n; });

check('W-0027', 'Harder\'s formula ∏ζ(1−dᵢ) on Weyl degrees: SL₂ {2} → −1/12 (matches the amalgam), SL₃ {2,3} → 0, Sp₄ {2,4} → −1/1440, G₂ {2,6} → ζ(−1)ζ(−5) = 1/3024',
  () => { const e = (x, n, d) => x[0] === BigInt(n) && x[1] === BigInt(d);
    return e(harder([2]), -1, 12) && harder([2, 3])[0] === 0n && e(harder([2, 4]), -1, 1440) && e(harder([2, 6]), 1, 3024); });

check('W-0027', 'the dihedral 12 as a number: |W| = ∏dᵢ for rank-2 types is A₂ 6, B₂ 8, G₂ 12; only G₂ hits 1/|ζ(−1)| = 12 — no pattern, so |W(G₂)| = 12 is not (yet) the ζ(−1) twelve',
  () => { const W = { A2: 2 * 3, B2: 2 * 4, G2: 2 * 6 }; const t = Number(zetaNeg(2)[1]);
    return W.A2 === 6 && W.B2 === 8 && W.G2 === 12 && t === 12 && Object.values(W).filter(w => w === t).length === 1; });

section('exploratory', '— Epic 3 Workstream 1: guarded hinge toy model (W-0034; OP-13 / OP-21 / OP-22) —');

check('W-0034', 'preflight & mutation rejection: pointed-tree validator rejects broken basepoint preservation (r[0]≠0), and naturality validator rejects non-natural Ω endomorphism',
  () => {
    const good = GuardedHinge.omegaPointedAtTop(3);
    const badTree = structuredClone(good);
    badTree.restrict[2][0] = 1;
    const goodLater = GuardedHinge.laterOmegaTables(3);
    const badNat = structuredClone(goodLater);
    badNat[2][0] = 0; // breaks naturality with stage 1 where later(0) = 1
    return GuardedHinge.isValidPointedTree(good) &&
      GuardedHinge.validatePointedTree(badTree).some(e => e.includes('basepoint')) &&
      GuardedHinge.isNaturalOmegaEndo(goodLater, 3) &&
      !GuardedHinge.isNaturalOmegaEndo(badNat, 3);
  });

check('W-0034', 'internal Heyting implication on Ω(m) is natural for m ≤ 4 and validates strong internal Löb equality (▷p ⇒ p) = p at every stage m = 2, 3, 4',
  () => GuardedHinge.impliesIsNatural(4) &&
    [2, 3, 4].every(m => GuardedHinge.strongLobHoldsAt(m)));

check('W-0034', 'exhaustive idempotents on Ω(m) (m = 2, 3, 4; all: 10, 41, 196; monotone: 8, 21, 55): every idempotent validating weak or internal Löb is constant ⊤, and 0 deflationary idempotents validate Löb',
  () => {
    const r2 = GuardedHinge.analyzeIdempotentsAtStage(2);
    const r3 = GuardedHinge.analyzeIdempotentsAtStage(3);
    const r4 = GuardedHinge.analyzeIdempotentsAtStage(4);
    const ok = r => r.allLobRuleSurvivorsAllConstantTop &&
      r.allInternalLobSurvivorsAllConstantTop &&
      r.allLobRuleSurvivorCount === 1 &&
      r.allInternalLobSurvivorCount === 1 &&
      r.lobRuleSurvivorsAllConstantTop &&
      r.internalLobSurvivorsAllConstantTop &&
      r.lobRuleSurvivorCount === 1 &&
      r.internalLobSurvivorCount === 1 &&
      r.deflationarySurvivorsCount === 0;
    return r2.allIdempotentCount === 10 && r3.allIdempotentCount === 41 && r4.allIdempotentCount === 196 &&
      r2.monotoneIdempotentCount === 8 && r3.monotoneIdempotentCount === 21 &&
      r4.monotoneIdempotentCount === 55 && ok(r2) && ok(r3) && ok(r4);
  });

check('W-0034', 'natural Lawvere–Tierney topologies on 𝒮_n (n = 2, 3, 4; counts 4, 8, 16): ▷ is not LT, 0 non-degenerate LT topologies validate Löb, ▷ equals the pointwise join of the F_{n+2} LT topologies ≤ ▷, and their topology-lattice join is degenerate ⊤',
  () => {
    const specs = [[2, 4, 3], [3, 8, 5], [4, 16, 8]];
    return specs.every(([n, totalLT, belowCount]) => {
      const r = GuardedHinge.analyzeLaterVsLTTopologies(n);
      return r.totalNaturalLT === totalLT &&
        r.laterIsNatural && !r.laterIsLT &&
        r.belowLaterCount === belowCount &&
        r.pointwiseJoinEqualsLater &&
        r.latticeJoinIsDegenerateTop &&
        r.nonDegenerateLTValidatingLob === 0;
    });
  });

check('W-0034', '𝒮₂ cohesive modalities computed from sierpinski.mjs: ♭ = [0,0,2], ♯ = [1,1,2], ʃ = [0,2,2] all refute Löb on Sub(*); ♭ admits no natural extension Ω → Ω; positive non-commuting factorization ♯∘ʃ ≅ ▷ on Sub(*) and all 11 objects of testFamily(), while ʃ∘♯ ≅ ∗',
  () => {
    const m = GuardedHinge.s2ModalitiesOnGlobalTruth();
    const objFact = GuardedHinge.s2CohesiveFactorizationOnObjects();
    const eq = (a, b) => a.length === b.length && a.every((v, i) => v === b[i]);
    return eq(m.flat.table, [0, 0, 2]) && eq(m.sharp.table, [1, 1, 2]) && eq(m.shape.table, [0, 2, 2]) &&
      !m.flat.validatesLobRule && !m.flat.validatesInternalLob &&
      !m.sharp.validatesLobRule && !m.sharp.validatesInternalLob &&
      !m.shape.validatesLobRule && !m.shape.validatesInternalLob &&
      !m.flatAdmitsNaturalOmegaExtension &&
      m.sharpJoinShapeEqualsLaterAtStage2 &&
      m.sharpAfterShapeEqualsLaterOnSubTerminal &&
      m.shapeAfterSharpEqualsTopOnSubTerminal &&
      objFact.objectsChecked === 11 &&
      objFact.sharpAfterShapeMatchesLater &&
      objFact.shapeAfterSharpMatchesTerminal;
  });

check('W-0034', 'atomic Lawvere–Tierney factorization in 𝒮_n (n = 2, 3, 4, 5): non-commuting ordered composite j₀ ∘ j₁ ∘ ··· ∘ j_{n-1} equals ▷ at every stage m ≤ n, and ♯_n ∘ ʃ_n = ▷^{n-1}',
  () => [2, 3, 4, 5].every(n => {
    const r = GuardedHinge.atomicLTCompositeEqualsLater(n);
    return r.allAtomicAreNaturalLT &&
      r.compositeEqualsLaterAllStages &&
      r.sharpAfterShapeEqualsLaterPower;
  }));

check('W-0034', 'smash-hom adjunction certifies pointedInternalHom: |Hom_*(Z ∧ A, B)| = |Hom_*(Z, [A, B]_*)| across all triples in 𝒮_{2,*} cap 2 (125 triples) and 𝒮_{3,*} cap 2 (bounded)',
  () => {
    const r2 = GuardedHinge.verifySmashHomAdjunction(2, 2);
    // For S_{3,*} cap 2 (34 objects), test a 4-object representative slice (64 triples) to stay sub-second.
    const s3objs = [
      GuardedHinge.zeroPointedTree(3),
      GuardedHinge.constantS0Tree(3),
      GuardedHinge.laterPointedTree(GuardedHinge.constantS0Tree(3)),
      GuardedHinge.laterPointedTree(GuardedHinge.laterPointedTree(GuardedHinge.constantS0Tree(3))),
    ];
    let s3ok = true;
    for (const A of s3objs) {
      for (const B of s3objs) {
        const homAB = GuardedHinge.pointedInternalHom(A, B);
        for (const Z of s3objs) {
          const lhs = GuardedHinge.pointedNaturalMaps(GuardedHinge.smashFunctor(Z, A), B, 3).length;
          const rhs = GuardedHinge.pointedNaturalMaps(Z, homAB, 3).length;
          if (lhs !== rhs) s3ok = false;
        }
      }
    }
    return r2.ok && r2.pairsChecked === 125 && s3ok;
  });

check('W-0034', 'pointed fixed-point collapse in 𝒮_{2,*} (exhaustive up to size cap 4 per stage, 41 iso classes): every reduced causal mixed-variance F ∈ {id, ∨, ×, ∧, [−,−]_*} admits uniquely X ≅ 0, whereas non-causal reduced left-shift ◀ admits 4 solutions',
  () => {
    const functors = [
      GuardedHinge.idFunctor,
      Y => GuardedHinge.wedgeFunctor(Y, Y),
      Y => GuardedHinge.prodFunctor(Y, Y),
      Y => GuardedHinge.smashFunctor(Y, Y),
      Y => GuardedHinge.pointedInternalHom(Y, Y),
    ];
    const zero = GuardedHinge.zeroPointedTree(2);
    const causalOk = functors.every(F => {
      const r = GuardedHinge.findGuardedFixedPoints(2, 4, F);
      return r.isoClassesChecked === 41 && r.solutions.length === 1 &&
        GuardedHinge.isomorphicPointed(r.solutions[0], zero);
    });
    const nonCausal = GuardedHinge.findGuardedFixedPoints(2, 4, GuardedHinge.nonCausalLeftShiftFunctor);
    return causalOk && nonCausal.solutions.length === 4;
  });

check('W-0034', 'pointed fixed-point collapse in 𝒮_{3,*} (cap 3, 101 iso classes) and 𝒮_{4,*} (cap 2, 34 iso classes): every reduced causal mixed-variance F ∈ {id, ∨, ×, ∧, [−,−]_*} admits uniquely X ≅ 0',
  () => {
    const functors = [
      GuardedHinge.idFunctor,
      Y => GuardedHinge.wedgeFunctor(Y, Y),
      Y => GuardedHinge.prodFunctor(Y, Y),
      Y => GuardedHinge.smashFunctor(Y, Y),
      Y => GuardedHinge.pointedInternalHom(Y, Y),
    ];
    return [[3, 3, 101], [4, 2, 34]].every(([n, cap, expectedClasses]) => {
      const zero = GuardedHinge.zeroPointedTree(n);
      return functors.every(F => {
        const r = GuardedHinge.findGuardedFixedPoints(n, cap, F);
        return r.isoClassesChecked === expectedClasses && r.solutions.length === 1 &&
          GuardedHinge.isomorphicPointed(r.solutions[0], zero);
      });
    });
  });

check('W-0034', 'non-reduced selection sits in F(0): X ≅ S⁰ ∨ ▷X has unique solution (Ω, ⊤) in 𝒮_{2,*} (cap 4) and 𝒮_{3,*} (per-stage cap [2,3,4]), and iteration matches (Ω, ⊤) for n = 2, 3, 4',
  () => {
    const r2 = GuardedHinge.findGuardedFixedPoints(
      2, 4, Y => GuardedHinge.wedgeFunctor(GuardedHinge.constantS0Tree(2), Y));
    const r3 = GuardedHinge.findGuardedFixedPoints(
      3, [null, 2, 3, 4], Y => GuardedHinge.wedgeFunctor(GuardedHinge.constantS0Tree(3), Y));
    const iterOk = [2, 3, 4].every(n => {
      const om = GuardedHinge.omegaPointedAtTop(n);
      const it = GuardedHinge.iterateGuardedFromZero(
        n, Y => GuardedHinge.wedgeFunctor(GuardedHinge.constantS0Tree(n), Y));
      return GuardedHinge.isomorphicPointed(it, om);
    });
    return r2.solutions.length === 1 &&
      GuardedHinge.isomorphicPointed(r2.solutions[0], GuardedHinge.omegaPointedAtTop(2)) &&
      r3.solutions.length === 1 &&
      GuardedHinge.isomorphicPointed(r3.solutions[0], GuardedHinge.omegaPointedAtTop(3)) &&
      iterOk;
  });

check('W-0034', 'unbidden object Ω ≅ 1 + ▷Ω (n = 2, 3, 4): finite-truncation |Aut_{𝒮_n}(Ω)| = 2 restricts to identity below top stage (so |Aut_{PSh(ω)}(Ω)| = 1), and pointed |Aut_*(Ω, ⊤)| = 1',
  () => [2, 3, 4].every(n => {
    const om = GuardedHinge.omegaPointedAtTop(n);
    const rhs = GuardedHinge.onePlusLaterUnpointed(om);
    const below = GuardedHinge.omegaAutsRestrictToIdentityBelowTop(n);
    return GuardedHinge.isomorphicUnpointed(om, rhs) &&
      GuardedHinge.countIsomorphisms(om, om, false) === 2 &&
      below.totalAuts === 2 &&
      below.allIdentityBelowTop &&
      GuardedHinge.countIsomorphisms(om, om, true) === 1;
  }));

section('exploratory', '— Epic 3 Workstream 2: attacking the linear bridge (W-0006; OP-16 × W-0019) —');

check('W-0006', 'exact unimodular even positive-definite Gram matrices for E8, E8⊕E8, and D16+ (with known-bad mutation rejected)',
  () => {
    const G8 = LinearBridge.gramE8();
    const G16 = LinearBridge.gramE8PlusE8();
    const GD16 = LinearBridge.gramD16Plus();
    const s8 = LinearBridge.symmetricSignature(G8);
    const s16 = LinearBridge.symmetricSignature(G16);
    const sD16 = LinearBridge.symmetricSignature(GD16);
    const good = [G8, G16, GD16].every(G =>
      LinearBridge.detBigInt(G) === 1n &&
      LinearBridge.isEvenLattice(G) &&
      LinearBridge.isPositiveDefinite(G));
    // Known-bad mutation: perturb one diagonal entry by +1 (breaks evenness & unimodularity).
    const mutated = GD16.map(r => r.slice());
    mutated[0][0] += 1n;
    const rejectsBad = !LinearBridge.isEvenLattice(mutated) && LinearBridge.detBigInt(mutated) !== 1n;
    return good &&
      s8.pos === 8 && s8.neg === 0 &&
      s16.pos === 16 && s16.neg === 0 &&
      sD16.pos === 16 && sD16.neg === 0 &&
      rejectsBad;
  });

check('W-0006', 'hyperbolicization obstruction: H(E8) = E8 ⊕ E8* has signature (8, 8) (signature/Witt class 0, Witt index 8), totally isotropic summands, and explicit GL₁₆(ℤ) isometry to U^{⊕8}',
  () => {
    const G8 = LinearBridge.gramE8();
    const H = LinearBridge.hyperbolicPullbackGram(G8);
    const U8 = LinearBridge.splitHyperbolicGram(8);
    const P = LinearBridge.hyperbolicIsometryToSplitU(G8);
    const sig = LinearBridge.symmetricSignature(H);
    const topLeftZero = H.slice(0, 8).every(r => r.slice(0, 8).every(v => v === 0n));
    const botRightZero = H.slice(8, 16).every(r => r.slice(8, 16).every(v => v === 0n));
    return LinearBridge.detBigInt(H) === 1n &&
      LinearBridge.isEvenLattice(H) &&
      sig.pos === 8 && sig.neg === 8 && sig.index === 0 &&
      topLeftZero && botRightZero &&
      LinearBridge.detBigInt(P) === 1n &&
      LinearBridge.matEqBig(LinearBridge.congruenceBig(P, H), U8);
  });

check('W-0006', 'D₁₆⁺ necessity kill: E8⊕E8 has 480 roots in 2 orthogonal components (240+240), D₁₆⁺ has 480 roots in 1 connected component (irreducible D16, no rank-8 unimodular sublattice), both match E₄(q)² through q²',
  () => {
    const cE8 = LinearBridge.rootGraphComponentSizes(LinearBridge.enumerateE8Roots());
    const cE8E8 = LinearBridge.rootGraphComponentSizes(LinearBridge.enumerateE8PlusE8Roots());
    const cD16 = LinearBridge.rootGraphComponentSizes(LinearBridge.enumerateD16PlusRoots());
    const n4 = LinearBridge.countNorm4Comparison();
    return JSON.stringify(cE8) === '[240]' &&
      JSON.stringify(cE8E8) === '[240,240]' &&
      JSON.stringify(cD16) === '[480]' &&
      n4.thetaMatchesThroughQ2 &&
      n4.e8PlusE8Norm2 === 480 && n4.d16Norm2 === 480 &&
      n4.e8PlusE8Norm4 === 61920 && n4.d16Norm4 === 61920;
  });

check('W-0006', 'T-duality collapse in II_{17,1}: explicit GL₁₈(ℤ) isometry M verifies E8⊕E8⊕U ≅ D₁₆⁺⊕U exactly (known-bad mutation rejected)',
  () => {
    const iso = LinearBridge.explicitIsometryE8E8UtoD16PlusU();
    const Gsrc = LinearBridge.blockDiag(LinearBridge.gramE8PlusE8(), LinearBridge.gramU());
    const Gtgt = LinearBridge.blockDiag(LinearBridge.gramD16Plus(), LinearBridge.gramU());
    const badM = iso.M.map(r => r.slice());
    badM[0][0] += 1n;
    const rejectsBad = !LinearBridge.matEqBig(LinearBridge.congruenceBig(badM, Gsrc), Gtgt);
    return iso.isUnimodular && iso.congruenceExact && rejectsBad;
  });

check('W-0006', 'Smith–Minkowski–Siegel mass formula for d = 8, 16, 32: exact Witt classification at d = 8 (1 class) and d = 16 (E8⊕E8 + D₁₆⁺ exhaust m₁₆), while m₃₂ > 4.03×10⁷ (≥ 8.06×10⁷ classes)',
  () => {
    const m = LinearBridge.verifyMassFormulaLandscape();
    return m.d8Exact && m.d16Exact &&
      m.m32Floor === 40309232n && m.minClasses32 === 80618466n;
  });

check('W-0006', 'Cartesian base dualizability (W-0019): in the 11-object test family of Cartesian 𝒮₂, only the terminal object ∗ is dualizable for ×',
  () => {
    const r = LinearBridge.checkCartesianDualizableInS2();
    return r.objectsChecked === 11 && r.dualizableCount === 1 && r.allDualizableAreTerminal;
  });

check('W-0006', 'unstable pointed dualizability under smash ∧: only 0 and S⁰ are dualizable in Set_* (cap 4, 4 objects) and 𝒮_{2,*} (cap 3, 16 iso classes)',
  () => {
    const r1 = LinearBridge.checkSmashDualizableInPointedTrees(1, 4);
    const r2 = LinearBridge.checkSmashDualizableInPointedTrees(2, 3);
    return r1.objectsChecked === 4 && r1.onlyZeroAndS0 &&
      r2.objectsChecked === 16 && r2.onlyZeroAndS0;
  });

section('exploratory', '— Epic 3 Workstream 1B: Post-Löb cohesion & Tomita–Takesaki / Euclidean Jordan modular flow (W-0035; Issue #14) —');

check('W-0035', 'Track 1B-1 (truncated sSet): ♯∘ʃ fixes ∅ (killing Löb), fails monomorphisms (∂Δ[1] ↪ Δ[1]), collapses in 2 steps 1-categorically on Disc(2), while ʃ∘♯ collapses in 1 step and coDisc(2) admits an explicit extra-degeneracy contracting homotopy',
  () => {
    const r = PostLob.checkTrack1B1InTruncatedSSet();
    return r.fixesEmpty && r.subPtCount === 2 && r.pointFixed &&
      r.nonIdempotent1Cat && r.shapeSharpOneStep && r.connectedCollapse &&
      r.failsMonomorphisms && r.contractibleCoDisc2 && r.rejectsBadHomotopy;
  });

check('W-0035', 'Track 1B-2 (Tomita–Takesaki in M₂(ℂ), M₃(ℂ)): polar decomposition S = JΔ^{1/2}, anti-unitary involution J(X) = X†, positive Δ(X) = ρXρ⁻¹, and algebra–commutant mirror Jπ_L(A)J = π_R(A†) (mutated J rejected)',
  () => PostLob.checkTomitaTakesakiPolarAndSwap().ok);

check('W-0035', 'Track 1B-2 (modular flow, KMS, cocycle, classical collapse): σ_t(A) = ρ^{it}Aρ^{-it} satisfies β = 1 KMS ω(Bσ_{t−i}(A)) = ω(σ_t(A)B) (β = 2 rejected), Connes Radon–Nikodym cocycle u_{s+t} = u_s σ_s(u_t), and collapses to id on commutative subalgebras commuting with ρ',
  () => PostLob.checkTomitaTakesakiFlowKMSAndCocycle().ok);

check('W-0035', 'Track 1B-2 (symmetric-cone scaling vs split Albert): 27-dim 𝔥₃(𝕆) satisfies Jordan identity, P(ρ^{1/2})∘P(ρ^{-1/2}) = id preserves positivity across all four 𝔥₃(ℝ,ℂ,ℍ,𝕆), while split 𝔥₃(𝕆_s) has nonzero nilpotent Hermitian X² = 0',
  () => PostLob.checkEuclideanConeScalingVsSplitAlbert().ok);

check('W-0035', 'Track 1B-2 (exact rational stabilizer-center obstruction across 𝔥₃(ℝ,ℂ,ℍ,𝕆)): dim h_ρ = (0, 2, 9, 28) and dim Der^{H_ρ} = dim z(h_ρ) = (0, 2, 0, 0) — only 𝔥₃(ℂ) admits a covariant state-generated modular flow',
  () => {
    const r = PostLob.checkStabilizerAndCenterAcrossFourAlgebras();
    return r.ok &&
      r.results.R.dimH === 0 && r.results.R.totalInvariants === 0 &&
      r.results.C.dimH === 2 && r.results.C.totalInvariants === 2 &&
      r.results.H.dimH === 9 && r.results.H.totalInvariants === 0 &&
      r.results.O.dimH === 28 && r.results.O.totalInvariants === 0;
  });

check('W-0035', 'Track 1B-2 (classical direction u ∈ S⁶ symmetry breaking): fixing ℂ_u ⊂ 𝕆 breaks h_ρ = so(8) (dim 28, center 0) to u(1)² ⊕ su(3) (dim 10, center 2, derived 8 fixing ℂ_u); in 𝔥₃(ℍ) it yields abelian u(1)³ (dim 3) with a 1-dim kernel on 𝔥₃(ℂ_u)',
  () => PostLob.checkClassicalDirectionSymmetryBreaking().ok);

check('W-0035', 'Track 1B-2 (octonionic triality frequency law & KMS boundary): unique SU(3)-central lift of 𝔥₃(ℂ_u) modular flow to 𝔥₃(𝕆) acts with α_k = h_j − h_l on ℂ_u and β_k = h̄ − h_k on ℂ_u^⊥ (nonzero even when h₂ = h₃ ≠ h₁)',
  () => PostLob.checkOctonionicTrialityModularFrequencies().ok);

check('W-0035', 'Track 1B-2 (Alfsen–Shultz dynamical correspondence): dim 𝔥₃(𝕂)₀ = dim Der(𝔥₃(𝕂)) holds uniquely for 𝕂 = ℂ (8 = 8 vs 5≠3, 14≠21, 26≠52), and ±ψ_a(b) = ±(i/2)[a,b] satisfy both axioms [ψ_a,ψ_b] = −[L_a,L_b] and ψ_a(a) = 0 over exact ℚ',
  () => PostLob.checkAlfsenShultzDynamicalCorrespondence().ok);

section('exploratory', '— Intrinsic becoming pilot: real spinor square and cheap controls (W-0007 / OP-17) —');

check('W-0007', 'real-rung spinor square: Q(s)=ssᵀ lies on the positive-trace null sheet and sampled sums remain causal; the mixed polarized bracket is spacelike (4 det = −1); Q↦−Q flips sheets through a determinant-preserving equivalence; ternary readability alone fails to select between ℤ/2 and ℤ/3',
  () => IntrinsicBecoming.checkRealSpinorSquareAndControls().ok);

section('exploratory', '— Thread P workstream: OP-8/OP-9/OP-10, Jordan–Lüders & Petz updating, and standing false controls (W-0037) —');

check('W-0037', 'OP-8 (distribution monad D vs modal ladder + 3 false controls): D preserves ∅, 1 and commutes with ʃ, ♭, ♯, □_open, ▷ on 𝒮₂ (exact isIso), fails idempotency and binary products (correlation), copy-natural iff Dirac; D_{≤1} breaks ∅/1/del, FinStoch_± breaks conditionals, and FinRel_total has all 15 conditionals on 2×2 with idempotent +',
  () => ThreadP.checkOP8DistributionMonadAndFalseControls().ok);

check('W-0037', 'OP-9 (universal affine broadcasting forces finite-dim simplex): non-unique pure-state decompositions block affine broadcasting on h₂(ℝ, ℂ, ℍ, 𝕆) (1/2 ≠ 1/4) and the square gbit (1/2 ≠ 0) via exact rational inner products, while simplex Δ₂ broadcasts uniquely via 3×3 diagonal joint',
  () => ThreadP.checkOP9NoBroadcastingForcesSimplex().ok);

check('W-0037', 'Freudenthal cubic & Cayley–Hamilton in 27-dim 𝔥₃(𝕆) over exact ℚ: closed-form det(X) matches Newton identity and X³ − Tr(X)X² + S₂(X)X − det(X)I = 0 vanishes identically on 20 random octonionic matrices',
  () => ThreadP.checkFreudenthalCubicAndCayleyHamilton().ok);

check('W-0037', 'Updating row & OP-22 (Peirce irreversibility + Jordan–Lüders filters across 𝔥₃(ℝ, ℂ, ℍ, 𝕆)): exact Peirce kernel dims (3, 6, 12, 24), strict entropy increase ΔS > 0 across 10,000 random states via P(e_i), and 10,000 adversarial Lüders filter trials preserve positivity/trace with non-vacuous repeatability and non-commutativity witnesses',
  () => ThreadP.checkJordanLudersAndPeirceIrreversibility().ok);

check('W-0037', 'Updating row & false controls (Jordan–Petz Bayesian inversion across 𝔥₃(ℝ, ℂ, ℍ, 𝕆) vs square gbit & split 𝔥₃(𝕆_s)): numerical prior recovery R_{ρ,E}(E(ρ)) ≈ ρ, positivity, and trace preservation across 10,000 faithful-interior trials of certified positive channels (with a non-self-adjoint witness per algebra) plus 2,500 complex-transpose trials; every admitted channel component passes the quaternionic rank-one boundary gate, while restoring entrywise conjugation as both fields of a component entry (forward and adjoint) is rejected; complex transpose is non-CP by a computed Choi antisymmetric direction; broken-trace mutation rejected; square gbit intrinsically non-self-dual (E†(1,1,1) = (2,0,1) ∉ C_□) and split 𝔥₃(𝕆_s) nilpotent',
  () => ThreadP.checkJordanPetzRecoveryAndFalseControls().ok);

check('W-0037', 'OP-10 (Goyal–Knuth–Skilling pair-amplitude forcing vs 4 false controls): multiplicative norm holds on all three 2D commutative algebras (ℂ, split-complex, dual); split-complex fails positivity & zero-divisor-freeness, dual fails faithfulness, ℝ & ℍ satisfy S1–S5 and are excluded only by dim=2, and 𝕆 breaks associativity',
  () => ThreadP.checkOP10GKSAndFalseControls().ok);

section('exploratory', '— Thread P Track 1: One-Summit Cone & Updating Test (OP-11 × OP-12 × OP-23 × PR #21; W-0040) —');

check('W-0040', 'Theorem 1 (spinor-square lightcone, parity refinement of PR #21, and Hurwitz cutoff): Q(s)=ss† exhausts positive-trace null sheets (incl. a₁=0 boundary) and 2-square sums decompose interior 𝔥₂(ℝ,ℂ,ℍ,𝕆)⁺ over exact ℚ; det(−I_d)=(−1)^d separates d=3 (needs reflection) from d=4,6,10 (−id_V ∈ SO\\SO₀); sedenions 𝕊₁₆ yield strictly timelike det=4 via zero divisor and split 𝕆_s preserve det=0 with negative/zero trace and computed orthogonal basis signature (5,5)',
  () => OneSummitCone.checkSpinorSquareLightconeAndFalseControls().ok);

check('W-0040', 'Theorem 2 (Jordan–Lüders boosts on JSpin_{n+1} vs square gbit C_□, plus simultaneous SO₀(n+1,1)×Spin₀(n+1,1) lift in 𝔥₃(𝕂)⁺): P(e^{1/2})=√det(e)·Λ_boost(η,n̂) holds across n∈{1..8} (incl. scalar r=0 and non-division n=3,5,6,7; mutated 2η rejected), while dim Aut(C_□)₀ = 1 (dilations only, zero continuous boosts); in 𝔥₃(𝕂)⁺ over exact ℚ, P(A⊕λe₃) acts as λAψ on V_{1/2}, intertwines P(A)(ψψ†)=(Aψ)(Aψ)† via Middle Moufang (broken in 𝕊₁₆), satisfies det(P(a)X)=det(a)²det(X), and compositions of positive A∈𝔥₂(𝕆)⁺ (det=1) boosts generate Spin₀(9,1)',
  () => OneSummitCone.checkJordanLudersBoostsAndSpinLift().ok);

check('W-0040', 'Theorem 3 (OP-12: Freudenthal pure-state equation X^#=0 is Baez–Huerta supersymmetry triple): exact ℚ Peirce block identity X^#=[[γÃ−(ψψ†)~, −Ãψ], [−(Ãψ)†, det(A)]] across 𝔥₃(ℝ,ℂ,ℍ,𝕆); at γ=1, X^#=0 ⇔ A=ψψ†, det(ψψ†)=0 (Hurwitz), and −(ψψ†)~ψ = ([u,v̄,v],[v,ū,u])ᵀ = 0 (diagonal + polarized Thm. 11 3-ψ\'s rule on (𝕆²)³; perturbed A rejected) + γ=0 boundary check; 𝕊₁₆ breaks both blocks (and breaks 3-ψ\'s rule even at det=0), while split 𝕆_s satisfies X^#=0 identically despite isotropic nilpotent X²=0, tr(X)=0',
  () => OneSummitCone.checkFreudenthalPureStateIsBaezHuertaFierz().ok);

check('W-0040', 'Theorem 4 (OP-23: G₂-equivariant Harvey–Lawson associator to Glennie G₈ bridge): exact 10-variable symbolic proof over ℚ[u₀,u₁,v₀,v₁,v₂,w₀..w₄] certifies diag(G₈(Γ(u,v,w))) = (−½‖[u,v,w]‖², Re(u)‖[u,v,w]‖², (½−Re(u))‖[u,v,w]‖²); exact 7/28 split across all 35 coordinate 3-planes of Im(𝕆), dense vanishing on all 7 Fano 𝔥₃(ℍ′) (mutated +G₈ rejected), exact Pythagorean Harvey–Lawson tilt G₈_{11}=−2(1−φ²), dense 8-component 𝕆³ & 𝕆_s³ spot-checks, and split 𝔥₃(𝕆_s) false control breaks G₈ with G₈_{11}=+2 = −½N([e₁,e₂,e₄])',
  () => OneSummitCone.checkHarveyLawsonToGlennieBridge().ok);

section('exploratory', '— Thread P Track 2: Mixed-State det(X) > 0 Brane & Black-Hole Interpretation (OP-12; W-0041) —');

check('W-0041', 'Theorem 1 (rank & signature stratification of 𝔥₃(𝕂) under Str₀ vs split 𝔥₃(𝕆_s)): exact ℚ Lie-algebra stabilizers across ℝ,ℂ,ℍ,𝕆 match Borsten et al. Small Orbits Table II (at 𝕆: dims 61, 52, 52, 52, 52; rank-3 det>0 splits into compact 1/2-BPS F₄(−52) (52,0) vs noncompact non-BPS F₄(−20) (36,16) with [𝔭,𝔭]⊂𝔰𝔬(9)); on split 𝔥₃(𝕆_s), explicit rational path in E₆(6)⁰ sends diag(1,1,1)↦diag(−1,−1,1) preserving det identically (collapsing det>0 into one 1/8-BPS orbit E₆(6)/F₄(4); computed f₄(4) trace-form inertia (28,24) + singular PSD inertia regression)',
  () => MixedStateBranes.checkOrbitStratificationAndSplitCollapse().ok);

check('W-0041', 'Theorem 2 (non-associative Peirce–Schur complement & 10D/11D massive-state kinematics): exact ℚ identity det(X) = γ det(A − γ⁻¹ ψψ†) across 𝔥₃(ℝ,ℂ,ℍ,𝕆) separates rank 1 (B=0, massless), rank 2 (B∈∂𝔥₂⁺\\{0}, lightlike residual), and rank 3 (B∈𝔥₂⁺, timelike squared rest mass det(X)/γ = det(B) > 0); B is Spin₀(9,1)-covariant under P(M⊕λe₃) and Sylvester catches (+,−,−) via tr(B)<0; sedenions 𝕊₁₆ break Schur by −det(ψψ†)/γ = −4 on A=ψψ† while split 𝕆_s preserve Schur and break positivity (w†Bw = −2 < 0)',
  () => MixedStateBranes.checkPeirceSchurComplementAndKinematics().ok);

check('W-0041', 'Theorem 3 (5D N=2 black-hole attractor = Jordan–Lüders whitening + exact all-orders flat moduli): exact ℚ diagonal & polarized GST metric a_{IJ}(h)=−(1/3)∂_I∂_J ln det(h)=(1/3)Tr(E_I, P(h⁻¹)E_J) + 26-dim hypersurface pullback V_BH=Z²+g^{ij}∂_iZ∂_jZ=3‖P(h^{1/2})Q‖_F²; Shirshov–Cohn P(e^{tY})Q = exp(2tL_Y)Q (<1e-14) certifies unique 0-moduli attractor h_*=det(Q)^{1/3}Q⁻¹ (V=Z², Hessian pos dims 5,8,14,26) on 1/2-BPS (+,+,+) vs exact all-orders flat moduli h(t)=P(h_*^{1/2})e^{2tY} (Y∈V_{1/2}(e₁), dims 2,4,8,16; V=9Z², h_*≠I mutation control rejecting naive P(e^{tY})h_*) generating F₄(−20)/Spin(9) on non-BPS (+,−,−); rank-2 runaway V→0 and split 𝔥₃(𝕆_s) indefinite metric (15,12)',
  () => MixedStateBranes.checkBlackHoleAttractorIsLudersWhitening().ok);

check('W-0041', 'Theorem 4 (cubic Bekenstein–Hawking entropy S_BH=π√det(X) vs Jordan von Neumann entropy S_vN & Peirce Second Law): S_BH is E₆(−26)-invariant and blind to rank 1 vs rank 2 (S_BH=0 vs S_vN=0, ln 2), preserved by unit-det Lüders boosts while Tr and S_vN change; octonionic Hadamard / Peirce Second Law det(Φ(X))=x₁₁x₂₂x₃₃ > det(X) & ΔS_vN > 0 holds on 2,000 dense interior trials across 𝔥₃(ℝ,ℂ,ℍ,𝕆)⁺ (with cubic Vieta check), while non-BPS (+,−,−) gives det 1→0 & 3→−1 and split 𝔥₃(𝕆_s) with diagonal (1,1,1) drops det 2→1',
  () => MixedStateBranes.checkCubicVsVonNeumannEntropyAndPeirceSecondLaw().ok);

section('exploratory', '— Thread P Track 2B: Cayley–Dickson Z2-Reflection & E6(6) <-> E6(-26) Real-Form Bridge (OP-12; W-0042) —');

check('W-0042', 'Theorem 1 (exact Z2-grading of h_3(O), h_3(O_s), e_{6(-26)}, e_{6(6)} under Cayley–Dickson gamma): symInertiaQ 1x1 & 2x2 regressions; Pistol FANO matches Cayley–Dickson eps=-1 on all 64 pairs; gamma is 27x27 Jordan auto splitting 15_+ (+) 12_- preserving Tr, #, det; full non-early-stop e_6=(24 Der_0+14 L_0) (+) (28 Der_1+12 L_1)=38(+)40 with graded Lie closure, 52-dim Leibniz derivation rule & 78-dim infinitesimal det-invariance; g_0(O)==g_0(O_s) identically in gl(27,Q) = su*(6)[(14,21), der=35] (+) su(2)[(0,3), der=3]',
  () => CayleyDicksonReflection.checkCayleyDicksonGrading().ok);

check('W-0042', 'Theorem 2 (exact Weyl–Berger reflection W([A,B;C,D])=[A,-B;C,D] & compactness swap): W maps e_{6(-26)}<->e_{6(6)} bijectively over Q with exhaustive 78x78 Z2-twisted bracket law & mutation controls (Ad_gamma, [A,B;C,-D]); exact Q[i] Jordan multiplication iso, det_O(T_gamma X)=det_{O_s}(X) & direct M_0+iT_gamma^{-1}M_1T_gamma identity; exact LDL^T trace-form inertias swap g_1 (12,28)<->(28,12) and e_6 (26,52)<->(42,36); usp(8)=Der_0(+)L_1^s closes (0,36) vs f_{4(4)} (28,24) and p_6 (42,0); dim F_4 = 52 > 36 = dim USp(8)',
  () => CayleyDicksonReflection.checkWeylBergerCompactnessSwap().ok);

check('W-0042', 'Theorem 3 (action of gamma & W on Track 2 / W-0041 OP-12 observables): at two Sylvester-certified interior moduli h in h_3(H)^+ (incl. strongly off-diagonal det=16), GST metric is block-diagonal, identical (15,0) on J_0 and negated (+12<->-12) on J_1; W-0041 orbit-collapsing generator L_{E_{12}(e_4)} has Tr_{27}(L_A^2)=3(A,A)=-6 in compact usp(8) (rotation I->diag(-1,-1,1)) vs +6 in noncompact e_{6(-26)}/f_4 (hyperbolic boost staying in (+,+,+)), while gamma-even control L_{E_{12}(e_1)} stays +6 in both; L_{e_1} 1/2-eigenspace V_{1/2}(e_1)=8_+ (+) 8_-; Peirce Second Law flips strictly on J_1^s',
  () => CayleyDicksonReflection.checkReflectionOnOp12Physics().ok);

check('W-0042', 'Theorem 4 (Cayley–Dickson tower d=2,4,8 & standing false controls): C[sl(3,C)(8,8)<->sl(3,R)^2(10,6)] & H[su*(6)(14,21)<->sl(6,R)(20,15), g_0=sl(3,C)[(8,8),der=16](+)u(1)[(0,1),center=1]] with full closure, W-bracket twist & explicit chain SL(3,R) subset SL(3,C) subset SU*(6) subset (E_{6(6)})^gamma vs O[k=52>36 unique fork]; O/O_s pass Jordan id while S_16 has (e_3+e_10)(e_6-e_15)=0 & breaks Jordan id; Hull 27x27 Jordan auto sigma=diag(1,1,-1) splits e_{6(6)}=46_+(so(5,5)[(25,20)](+)so(1,1)[(1,0)])(+)32_-(16,16) balanced giving USp(4,4)(16,20); Stab_{F_4}(h_3(C_u))=su(3)_c(+)su(3)_ew(8+8) vs Stab_{F_4}(h_3(H))=usp(6)(+)usp(2)(21+3)',
  () => CayleyDicksonReflection.checkTowerAndFalseControls().ok);

section('exploratory', '— Thread P Track 3: Triality, the Freudenthal Cubic Triple & Symmetrization Ladder (OP-17; W-0043) —');

check('W-0043', 'Theorem 1 (exact triality algebra tri(K) = Stab_{Der(h_3(K))}(e_1,e_2,e_3) across R,C,H,O & faithful outer S_3 = Out(so(8))): symInertiaQ 1x1/2x2/singular/asymmetric regressions; exact Q dims (0,2,9,28), direct Stab_Der solves for R,C,H, centers (0,2,0,0), compact inertias, projection ranks (0,1,6,28), bare-trilinear dims (2,4,11,30) (+2 scalar torus), H non-simple (3 commuting 3-dim ideals), unique simple D_4 = so(8) at O; exact 27x27 inner S_3 = <C, T_23, T_12 = C T_23> < F_4 preserving Tr,#,det & commuting with W-0042 gamma (unconjugated T_23 rejected), acting via Ad_C(T_1,T_2,T_3)=(T_3,T_1,T_2) & Ad_{T_23}=(KT_1K,KT_3K,KT_2K) with Hom_{tri(O)}(rho_i,rho_j)=delta_{ij}',
  () => TrialitySummitTriple.checkTrialityAlgebraAndOuterS3AcrossFourAlgebras().ok);

check('W-0043', 'Theorem 2 (three S_3-conjugate Spin(9)_k < F_4, S_3 -> Z/2 breaking & 45-dim Lorentzian so(9,1)_k lift): exact 52-dim Lie-closed f_4 = so(8) (+) m_1 (+) m_2 (+) m_3; each s_k = Stab_{f_4}(e_k) has dim 36, center 0, inertia (0,36), [tri(O), m_k] = m_k (rank 8, ruling out so(8)+su(3)), pairwise/triple intersections = 28-dim tri(O), permuted transitively by S_3; fixing e_3 leaves Stab_{S_3}(e_3) = <T_12> = Z/2 preserving V_0(e_3) setwise (e_1<->e_2, conj P_3) and swapping transverse Spin(8) slots P_1<->P_2 inside irreducible 16-dim Spin(9,1) spinor V_{1/2}(e_3); adjoining 9-dim traceless L_{V_0(e_3)_0} closes 45-dim so(9,1)_3 (inertia (9,36), [b,b] subset so(9)_3, preserves V_0/V_{1/2} & Minkowski det_2, S_3-conjugate to so(9,1)_{1,2}, wrong-slot boost rejected across all 45 gens) + W-0035 u in S^6 link (exact S_3-equivariance Ad_G(D(h)) = D(G.h), inner time reversal Ad_{T_13}(D(1,2,3)) = -D(1,2,3), and Schur-split d=1 / c=-1 / single-slot mutation controls)',
  () => TrialitySummitTriple.checkThreeSpin9SubgroupsSymmetryBreakingAndLorentzianLift().ok);

check('W-0043', 'Theorem 3 (exhaustive Dynkin Out(g) classification over C/compact, Barton–Sudbery compact magic square & E_8 innerness obstruction OP-17(a)): 31 simple Cartan matrices through rank 8 (all PD verified) isolate |Aut(D_4)| = 6 uniquely vs Out(F_4) = Out(E_8) = 1; exact 248-dim compact e_{8(-248)} = L_3(O,O) (T_{x,y} span rank 28, full antisymmetry, [e_8,e_8]=248, compact Killing diags -960/-240, 455+20 Jacobi regression with cDiag=-1 rejected, closed 52-dim f_{4(-52)} = L_3(R,O)); explicit rational inner exponentials Phi_C, Phi_{T_12}, exp(pi ad(J_k)) in Int(e_8) (degree-5 minimal polys verified on all 248 basis elts, dense random bracket preservation) generate S_3 acting simultaneously as outer triality on BOTH so(8) factors + OP^2 Cartan involutions for k=1,2,3',
  () => TrialitySummitTriple.checkDynkinOutE8ObstructionAndMagicSquare().ok);

check('W-0043', 'Theorem 4 (symmetrization ladder vs W-0002/W-0034/OP-22 & 4 standing false controls): S_2 base directed (flat != sharp, sharp o shape != shape o sharp) & S_3 transitivity on {e_1,e_2,e_3} blocks an invariant time/frame choice; FC1 split h_3(O_s) keeps dim 28 certified Jordan derivations, C/T_23/T_12 Jordan autos, inertia (16,12) = so(4,4) & faithful outer S_3; FC2 sedenions S_16 keep flexible cyclic Re((xy)z) on all 4,096 triples yet tri(S_16) collapses to dim 16 = g_2 (+) u(1)^2 (derived 14-dim ideal certified equal to diagonal Der(O) = g_2, direct Jordan-id failure witness); FC3 d=3 real rung (W-0007) has dim tri(R)=0, direct dim Der(h_3(R))=3, Out(A_1)=1; FC4 rootless Leech lattice Lambda_24 via [24,12,8] Golay code G_24 (4,096 codewords, exact upper-triangular HNF unimodular G=(1/8)BB^T with det(G)=1, exhaustive square-partition check for norms 16 & 32, 0 norm-2 roots, all 196,560 norm-4 vectors genuinely verified via norm2===32 && inLeech8, mutated Golay rejected)',
  () => TrialitySummitTriple.checkSymmetrizationLadderAndFourFalseControls().ok);

section('exploratory', '— Thread P Track 4A: Classical Interface, BGW Axiom Audit, Selection Principle & Gauge-Observable Boundary (OP-24 × OP-21 × OP-22; W-0044) —');

check('W-0044', 'Theorem 1 (OP-24 BGW axiom-by-axiom audit & sharp obstruction boundary over exact Q): symInertiaQ regressions & Fano match; sharpened Prop. 4.14 drops Def. 4.1(b) dagger, Def. 4.1(c) generation & local tomography (52-dim f_4=Der(h_3(O)) certified via 1,404 exact [D,L_{B_a}]=L_{D(B_a)} identities, D(I_3)=0 & Tr(D(B_a))=0 forcing Tr(x_p-x_p^2)=0, non-diagonal octonionic rank-2 Peirce domination & V_{1/2} PSD break, Glennie G_8=(-2,0,2) vs 0 on h_3(H), non-idempotent & non-derivation mutation controls); classical B=R^n control (C_min=C_max with indefinite rejection, direct dim Der(R^3)=0); dropping ONLY Layer 2(a) non-compact boosts admits F_4xPU(2)-equivariant spectrahedral EJA composite pi(X,Y)=L_X(x)Y in h_54(C) (exact LDL^T inertias, product-state surjectivity, genuine entanglement <W_ent,omega_Psi>=-1/6<0, sole failure Tr_{27}(L_p-L_p^2)=4 & patched-projection mutation rejected); dropping ONLY Layer 1 admits dynamical/dagger/locally-tomographic GPT cones C_min!=C_max (non-diagonal octonionic & complex boost dagger checks, calibrated W_bad=-1/2 rejected); non-locally-tomographic h_2(R)(x)~h_2(R)=h_4(R) (dim 10>9) & h_2(C)(x)~h_2(C)=h_4(C)(+)h_4(C) (dim 32>16); FC1 split h_3(O_s) (trace (15,12,0), M^s_{E11} (9,8,10), nilpotent) & FC2 square gbit C_sq (computed dot3Q non-self-duality, PR-box CHSH=4>2)',
  () => ClassicalInterfaceSelection.checkBGWAxiomAuditAndBoundaryWitnesses().ok);

check('W-0044', 'Theorem 2 (OP-21 x OP-22 x OP-24 continuous classical interfaces & selection vs invariant averaging on S^6, OP^2 & F_4/Spin(8) over exact Q): symmetric OP^2=F_4/Spin(9) (52=36+16, [p,p]=so(9)_3, single-seed cyclic isotropy irreducibility 16/16, S^8 fiber [q,q] subset so(8), Peirce fiber split 27=1+1+9+16) vs non-symmetric nearly Kahler S^6=G_2/SU(3) (14=8+6, [m,m] not subset su(3), single-seed cyclic isotropy irreducibility 6/6, J_{e1} commutant, h_3(O)^{su(3)}=h_3(C_{e1}) dim 9); exact G_2 x S_3 split tri(O)=(g_2(x)1)(+)(Im O(x)V_std) (28=14+14, 98 exact [X,D_u(h)]=D_{X(u)}(h) identities), first-order G_2/S_3 annihilation of W-0035 modular flow D_u(h) on both 14-pt axial & 56-pt non-axial S^6(Q) designs vs surviving Casimir Tr(D_u(h)^2)=-4Q(h) & dissipative dephasing L_h/Lbar_h (ratio 7:3); unconditional Schur dim End_{f_4}(h_3(O)_0)=1 & exact 259-pt weighted rational projective 2-design on OP^2(Q) (w_diag=1/13, w_bal=12/13; uniform mutation rejected) matching int p=(1/3)I_3, int L_{p-(1/3)I}=0, Phi_bar^{F_4}=Pi_1+(1/13)Pi_26 (rank-27 non-idempotent depolarizer erasing classical records: purity 7/18 -> 1015/3042) & int(L_{p-(1/3)I})^2=(2/9)Pi_1+(8/117)Pi_26; S_3 Lorentzian duality cap_k so(9,1)_k=so(8) (dim 28, zero boosts) vs sum_k so(9,1)_k=e_{6(-26)} (dim 78); unified (3+4d^2)-pt rational 2-design load-tracking across R,C,H,O (7,19,67,259 pts; lambda_d=2/(2+3d)=(2/5,1/4,1/7,1/13)); FC1 split O_s (3 orbits, u_null^2=0, u_time^2=+1), FC2 H (1-dim free kernel on j*C_{e1}), FC3 R^3 (Der=0, computed Phi_{R^3}=I_3 lambda_0=1, S_3 kills e1-e2)',
  () => ClassicalInterfaceSelection.checkSelectionVsInvariantAveraging().ok);

check('W-0044', 'Theorem 3 (OP-24 x W-0026 x W-0035 x W-0042 x W-0043 SU(3)_c and SU(3)_c x SU(3)_ew observable-algebra & stabilizer boundary over exact Q/Q[i]): exact zero-residual adjointMatOnBasisQ; Fano-derived Cartan weights Im O=1+3+3bar & g_2=2+6_long+6_short (Killing length^2 ratio=3, closing W-0026), cubic Leibniz defect 3e_7 excluding u(3), W(G_2) central involution c=-1 & order-3 SU(3)_c auto p; mutual centralizers Cent_{f_4}(su(3)_c)=su(3)_ew (dim 8, zero center) & W-0035 Unification t_ew=su(3)_ew cap tri(O)==span{D_{e1}(h)}; full 4-Cartan weights 27=(1,1)+(1,8)+(3,3)+(3bar,3bar) & 52=(8,1)+(1,8)+(3,6bar)+(3bar,6) with exact Z_3 quotient; unconditional Schur dim End_{su(3)^2}(h_3(O))=4 with J_col failing Jordan Leibniz by -(3/2)F12(e_7); SM intersection g_12=(su(3)_c(+)su(3)_ew) cap so(9)_1=su(3)_c(+)su(2)_ew(+)u(1)_Y (compact (0,12), exact Y=(0,+-1/3,+-1/2,+-1/6), computed Z_6 quotient over smWeightSpecs with Z_2/Z_3 mutations rejected) & sharp boundary: Reading 1 non-chiral real 16 (zero RH singlets, no |Y|=2/3 or 1) vs Reading 2 su(2)_ew==4D spatial SO(3)<so(3,1)_1, direct (R_z,K_z,Y_6) chiral pairing 2_L(x)(3_{+1/6}+1_{-1/2}) (+) 2_R(x)(3bar_{-1/6}+1_{+1/2}) on V_{1/2}(e_1)_C, closed so(9,1)_1 & e_{6(-26)}, Cent_{so(9,1)}(so(3,1))=su(4) (dim 15), Cent_{e_{6(-26)}}(so(3,1))=su(4)(+)so(1,1) (dim 16, ZERO internal su(2)_L) leaving unbroken u-preserving U(3) (dim 9); exact 9-stabilizer superselection lattice (dims 1,2,3,5,6,9) & FC3 BGW extra classical bit h_3(C)(x)~h_2(C)=h_6(C)(+)h_6(C) (dim 72>36, center R^2, NPT Bell witness); FC1 split h_3(O_s) (full-351-scan & 1,404-pair Leibniz f_{4(4)} (28,24), spacelike e_1->su(2,1)(4,4)(+)su(3)(0,8), timelike e_4->sl(3,R)^2(10,6)) & FC2 h_3(H) (Stab_{sp(3)}(h_3(C))=u(3) dim 9, ker=u(1) dim 1, NO su(3)_c)',
  () => ClassicalInterfaceSelection.checkSu3ObservableAlgebraBoundary().ok);

check('W-0044', 'Theorem 4 (Track 4A cross-track consolidation W-0022..W-0043 -> W-0044 over exact Q): Newton & Cayley-Hamilton det cross-check; exact 9-stabilizer Jordan conditional expectation ladder E_G:h_3(O)->h_3(O)^G (idempotent, unital, trace-preserving, self-adjoint, universal 27-basis bimodule law E_G(A o X)=A o E_G(X) with E_mut & E_bad2 non-subalgebra mutations rejected, idempotent filtration & monotone generalized octonionic Hadamard staircase 27->9->5->3->2->1 with strict < on all 50 steps of 10-trial adversarial interior check + explicit equality-locus witness X_eq, exact Jordan-Petz sufficiency & quadratic bimodule across all 9 stabilizers & all 3 G-invariant prior regimes [non-diagonal complex rhoHalfU3 rejecting E_mut, real rhoHalfG2, diag(1,4,9), diag(1,4,4), I_3]) vs F_4-averaged Peirce depolarizer Phi_bar^{F_4}=Pi_1+(1/13)Pi_26 (non-idempotent, h3QuadQ Petz erasing 168/169 of pointer bit e_1); exact W-0042/W-0043/W-0044 identity gamma=exp(pi H_2)=I_27+2 H_2^2 in SU(3)_c fixing h_3(C_{e1}) pointwise, commuting with su(3)_ew, closed 6-dim so(3,1)_1, u(1)_Y & all 6 S_3 autos, grading su(3)_c=4_+(su(2)+u(1))(+)4_-, g_2=6_+(so(4))(+)8_-, g_12=8_+(+)4_-, f_4=24_+(+)28_-; W-0041 non-BPS flat moduli V_{1/2}(e_1) certified as Reading-2 4D spin-1/2 Weyl spinor (su(2)_ew Casimir -(3/4)I_16 vs -2I_3 on spatial R^3, gamma-split 8_+(+)8_-) + FC1 split h_3(O_s) breaking Hadamard staircase (det 2->1) & FC2 h_3(H) conditional expectation E_{U(1)} (1-dim abelian ker, no SU(3)_c)',
  () => ClassicalInterfaceSelection.checkTrack4aConsolidation().ok);

section('exploratory', '— Thread P Track 4B: Lifting the Reading 1 / Reading 2 Wall Beyond One Real h_3(O) (W-0044 -> W-0045) —');

check('W-0045', 'Theorem 1 (complexification h_3(O)_C [E_6(-78) subset E_6(C)] & 56-dim Freudenthal-Tits F(h_3(O)) [E_7(-25)] over exact Q/Q[i]): explicit 133-dim e_{7(-25)} on 56-dim F(h_3(O)) (exhaustive KKT 3-grading closure on all 729 [tilde,hat] & 2,133 [g_0,tilde]/[g_0,hat] pairs + [k_79,k_79] closure, exact symplectic Omega & quartic I_4 invariance with mutations rejected, inertia (54,79,0), maximal compact k_79 = e_{6(-78)} (+) u(1) with Z_0^2 eigenvalues {-1^54, -9^2} and explicit -9-eigenvectors (I_3,0,-1,0),(0,I_3,0,-1)); Reading 1 COMPLETELY LIFTED on h_3(O)_C via compact e_{6(-78)} subset k_79: Wick rotation of so(3,1)_1 -> compact su(2)_L (+) su(2)_R subset so(10)_1 (0,45), Cent_{so(10)_1}(su(3)_c) = su(2)_L (+) su(2)_R (+) u(1)_{B-L} (0,7), Cent_{e_{6(-78)}}(su(3)_c) = su(3)_L (+) su(3)_R (0,16), all 16 exact Q[i] eigenvectors of V_{1/2}(e_1)_C with explicit (c_1,c_2) color weights giving one complete chiral SM generation (Q_L, L_L, u_R^c, d_R^c, nu_R^c, e_R^c) with zero anomaly sums & exact Z_6 quotient, while inside e_6(C) diagonal so(3,1)_1 leaves abelian C^2 (zero su(2)_L) and chiral sl(2,C)_R forces C_2(su(2)_R)=0 on all 8 SU(2)_L-doublets; Reading 2 EXHAUSTIVE NO-GO inside real e_{7(-25)}: Cent(su(3)_c)=su(3,3) (18,17), Cent(so(3,1)_1)=so(7,1)(+)sl(2,R) (9,22 = (7,21)+(2,1)), Cent(so(3,1)_1(+)su(3)_c)=sl(2,R)(+)so(1,1)(+)u(1)_Y (3,2; maximal compact u(1)^2 abelian, ZERO compact su(2)_L), while explicit unique compact-su(2)-admitting branch so(3,1)_vec subset su(3,1) subset su(3,3) (all boost brackets & full Cent=15+3 ideal split verified, Cent with su(3)_c=(0,4)) has Casimir C_2(C_2+2I_56)=0 (36 spin-1 + 20 spin-0, ZERO spin-1/2 vs Dirac 32 spin-1/2); FC1 split e_{7(7)} (70,63, non-compact color su(2,1) (4,4)) & FC2 reduced tower R,C,H -> sp(6,R) (21,(12,9)), su(3,3) (35,(18,17)), so*(12) (66,(30,36))',
  () => ReadingBoundaryEnlargements.checkComplexifiedAndFreudenthalE7Boundary().ok);

check('W-0045', 'Theorem 2 (real e_{8(-24)} = L_3(O_s, O), Reading 2 existence lift, exact Distler-Garibaldi 2010 chirality/mirror wall across all 3 real forms of E_8, Wilson 5 D_5+D_3 splittings & W-0043 inner S_3 obstruction over exact Q/Q[i]): Barton-Sudbery L_3(O_s, O) (248-dim, structured+dense Jacobi with cDiag=-1 rejected, [e_8,e_8]=248, full 248x248 strictly diagonal Killing matrix with exact diagonal set {+-960,+-240} & inertia (112,136,0), exact Cartan split k_136(+)p_112) vs FC1 split e_{8(8)}=L_3(O_s,O_s) (128,120,0) & FC2 compact e_{8(-248)}=L_3(O,O) (0,248,0, zero Lorentz); exact 3,360 bivector brackets for so(12,4)_0 (48,72,0) (+) S_+^{12,4} (64,64,0) & explicit long-root sl(2,R) centralizer = Theorem 1 e_{7(-25)} (dim 133, (54,79,0), 4 C_2 min poly C(C-3)(C-8)=0 & traces certifying 248=133+3+56x2); DG-1 (a=1, so(1,3) subset e_{8(-24)}): Cent=so(11,1) (66, (11,55,0)), (ToE2) boson C_2 in {0^78,-2^42} & spinor C_2=-3/4 I_{128}, explicit compact g_SM (0,12) commuting with so(1,3) LIFTS Reading 2 existence with V_{2,1}=(16,+1/2)(+)(16bar,-1/2) containing all 16 SM Weyl states, YET exact mirror doubling mult(w)=mult(-w) (net chirality=0) & explicit Lemma 7.1 quaternionic anti-involution J_1=(2E_{4,6})(2E_{0,7}) o conj (J_1^2=-I_{128}, commuting with all 55 gens of Spin(11), anticommuting with non-compact H_{1,1}=E_{7,8}); DG-2 (a=3, e_{8(-24)}): Cent=so(9,3) (27,39,0), Remark 7.2 32-dim self-conjugate V_{2,1} & J_2^2=-I commuting with 39 gens of Spin(9)xSpin(3); DG-3 (a=5, split e_{8(8)}): Cent=so(7,5) (35,31,0), self-conjugate Pati-Salam V_{2,1} & J_3^2=-I commuting with 31 gens of Spin(7)xSpin(5); Wilson 5 D_5+D_3 splittings (only so(10)+so(2,4) compact GUT) & §2.7 3-gen wall 128<180<192; W-0043 inner S_3 < Int(e_{8(-24)}) (deg-5 min polys & S_3 rels on all 248 basis elts, bracket auto) rotates so(1,3) to rank 12 (all-3 rank 15) & maps boson F_0(0,0) -> fermion F_1(0,0), leaving only Z_2 stabilizer Phi_{T_23}',
  () => ReadingBoundaryEnlargements.checkE8Minus24DistlerGaribaldiAndTriality().ok);

check('W-0045', 'Theorem 3 (external spacetime tensoring SL(2,C)_ext x E_{6(-78)}, Baez-Bokor-Boyle bi-Cayley Jordan triple, Krasnov Spin(11,3) chiral slice, Kac-Moody E_6..E_11 / Meissner-Nicolai K(E_10) 56=8+48, fate of Thread P operational structures & Issue #35 FC3 over exact Q/Q[i]): external SL(2,C)_ext x E_{6(-78)} satisfies (ToE1)-(ToE3) with exact 0 antilinear G_LR intertwiners (vs 32 for vector-like su(3)_c+u(1)_{B-L} control) and spin-1/2 Casimir -3/4 I_2; Baez-Bokor-Boyle bi-Cayley positive hermitian Jordan triple W=V_{1/2}(e_3)_C closes across all 4,096 basis triples under {X,Y,Z}, satisfies full Jordan triple identity (with dropped-third-term mutation rejected), has exact strictly positive diagonal trace form 12 I_16 & computed dim_R inn_R(W)=46, while 3 overlapping Peirce 16s inside one h_3(O)_C have pairwise inter 8, triple 0, span 24<48 (blocking 3 independent generations); Krasnov Spin(11,3) (dim 91, (33,58,0)) inside so(12,4)_0 via 2 H_{1,1}=2 E_{7,8} splits S_+^{12,4}=64_+(+)64_-, preserved by all 91 gens while all 28 extra so(12,4)_0 gens & DG Lemma 7.1 J_1 swap 64_+ <-> 64_-, certifying s_1..s_5=+1, all 6 SM multiplets & identical (-1,-1) spin-down weights for 100% chiral 16 (ZERO mirrors) at the Coleman-Mandula/ghost price of 40 indefinite mixed coset gens (30,10,0) & 1-gen cap 64<192; Kac-Moody E_6..E_11 exact Cartan dets (+3,+2,+1,0,-1,-2) & inertias (E_10 hyperbolic (9,1,0), E_11 non-hyperbolic (10,1,0)); Meissner-Nicolai K(E_10) 56=8+48 reproduces ALL 48=3x16 SM Q_em ({+-1:3, 0:6, +-2/3:9, +-1/3:9}) with zero SU(8) SM charges, exact 8 fractionally charged gravitinos ({+-2/3:1, +-1/3:3}), & directly computed sum Q_em=sum Q_em^3=0 on both 48 and 8; operational fate: all 26 i L_A in e_{6(-78)} leave real h_3(O)^+, Z_0 in u(1) subset e_{7(-25)} has (Z_0^2+I)(Z_0^2+9I)=0 -> exp(pi Z_0)=-I_56 blocking any salient invariant cone, W-0044 gamma=exp(pi H_2) in SU(3)_c lifts up the ENTIRE split-second-factor magic-square tower F_4 (24+28) -> E_{6(-26)} (38+40) -> E_{7(-25)} (69=66+3, so*(12)+su(2) & 64_-) -> E_{8(-24)} (136=133+3, e_{7(-5)}(64,69)+su(2)(0,3) & 112_-) preserving Omega, I_4 & e_{8(-24)} bracket; genuine 54-dim FC3 classical-bit doubling h_3(O)(+)h_3(O) has computed 54x54 trace-Gram inertia (54,0,0), rank-104 54x54 derivation matrices passing 54-dim Leibniz, L_{I_3}=I_27 & cross-copy mutation rejected (Der=f_4(+)f_4, zero so(10))',
  () => ReadingBoundaryEnlargements.checkExternalTensoringAndEnlargements().ok);

check('W-0045', 'Theorem 4 (Track 4B cross-track consolidation W-0040..W-0044 -> W-0045 over exact Q): complete 4-rung Weyl-Berger reflection bridge M(O,A_s) <-> M(O_s,A_s) (F_4<->F_{4(4)}, E_{6(-26)}<->E_{6(6)}, E_{7(-25)}<->E_{7(7)}, E_{8(-24)}<->E_{8(8)}) unified by gamma=exp(pi H_2)=I_27+2 H_2^2 derived directly from su(2)_fixH=[su(3)_c^+,su(3)_c^+]: identical gamma-even spines sp(3)+su(2), su*(6)+su(2), so*(12)+su(2), e_{7(-5)}+su(2), exact odd-sector signature flips (0,28)<->(28,0), (12,28)<->(28,12), (24,40)<->(40,24), (48,64)<->(64,48) with universal odd difference (28,16,16,16), explicit W_27 on F_4/E_6, W_56([A,B;C,D])=[A,-B;C,D] on E_7 (Z_2-twisted bracket + untwisted mutation rejected), & exhaustive 248x248=61,504 basis-pair Z_2-twisted Weyl-Berger isomorphism on E_{8(-24)}<->E_{8(8)} (11,424 nonzero odd-odd terms flipping sign); unified exact-Q salient-cone existence criterion dim V^k across all 6 modules: h_3(O) (dim 1), FC3 h_3(O)^2 (dim 2 + idempotent rank-18 E_{SU(3)_c} commuting with su(3)_c^2 & obeying 54-dim Jordan bimodule law), FC1 split h_3(O_s) under usp(8) (0,36) (dim 0 vs Der_0 mutation dim 1), h_3(O)_C (dim 0), F(h_3(O)) (dim 0), and direct exact-Q rank-248 proof dim Cent_{e_{8(-24)}}(k_136)=0 (single-gen ctrl dim 92); canonical FC2 Freudenthal subalgebra embeddings K=R,C,H,O with literal subspace equality restrict(Cent_{e_{7(-25)}}(su(3)_c), F(h_3(C_{e1}))) == su(3,3) in gl(20,Q) and restrict(so*(12), F(h_3(H))) == so*(12) in gl(32,Q); cross-track quantitative separation invariants locking the five-way Reading 1 / Reading 2 trade-off (52-45=7<10, 24<48, 40 mixed coset gens, 128<180<192, det A(E_10)=-1)',
  () => ReadingBoundaryEnlargements.checkTrack4bConsolidation().ok);

section('exploratory', '— Thread P Track 5: Homotopy Bridge, OP-22 Stabilization Kernel, OP-11 Adams Audit & OP-26 RHH Boundary (W-0046) —');

check('W-0046', 'Theorem 1 (OP-22 stabilization kernel vs algebraic Peirce / conditional-expectation kernels, testing P-02 over exact Z & Q): SNF & symInertiaQ (1x1/2x2/singular/asymmetric + Schur-symmetry) regressions; exact Z graded Pontryagin coproduct in H_*(Omega S^{d+1}; Z) derives a_1^2=2a_2 (even d, H([iota_d,iota_d])=2, obstructing space-level retraction r:Omega S^{d+1}->S^d) vs a_1^2=0 (odd d, H=0; Koszul mutation rejected); exact Z SNF & Bernoulli |im J_{4k-1}|={24,240,504} across d=1..8,10,12 certify Exact Splitting Dichotomy (even d>=2 splits in Ab iff d not in {2,4,8}, exhaustive 2/288/28,800 End_Ab idempotent & Hom_Ab section scans finding 0 matches at d=2,4,8 via 1=2k obstruction vs explicit split P_d=id-(1/2)H[iota_d,iota_d] at d=6,10,12 & explicit odd-prime local splits at p=3,5; no-twist & Hopf=1 mutations rejected; higher S^4 torsion pi_{10}->pi_6^s also non-split & pi_6(S^3)->pi_3^s injective non-surjective); exact Q Sullivan minimal cdgas M(S^n) (d^2=0, Leibniz, Betti, Quillen factor 2, S^7 cdga d-commutation & S^8 Betti check, zero-diff mutation rejected, total rational erasure Q->0 on pi_{2n-1}) & non-linear/non-convex rational 4-cohomotopy image g^2=0 on S^4xS^4 (1,1) & mixed CY_4 slice vs positive-definite Braun-Valandro rank-3 algebraic sublattice (det=2604, g^2=0 <=> g=0) & HP^2; side-by-side W-0037/W-0044 Peirce Phi (derived via jordanQuadQ, idempotent, unit-preserving, ker dims 3,6,12,24, d=1 reverse mismatch), non-diagonal complex Petz E_{SU(3)_c} check (with bad-mask mutation rejected), & invertible non-idempotent Phi_bar^{F_4}',
  () => HomotopyBridgeAndStabilization.checkOp22StabilizationKernel().ok);

check('W-0046', 'Theorem 2 (OP-11 homotopy half & W-0015 Adams audit, testing P-01 over exact F_2, Z & Q): exact F_2 Milnor dual Steenrod algebra A_*=F_2[xi_1..xi_4] cobar complex through t=17 (d^2 o d^1=0 on all monomials, xi_2 mutation rejected; Ext^{1,t}={h_0,h_1,h_2,h_3,h_4} at t=1,2,4,8,16; full 8-class Ext^{2,t} & vanishing h_0h_1=h_1h_2=h_2h_3=0; exact h_0-tower heights 2,8,16 with h_1^3=h_0^2h_2; Adams d_2 target h_0h_1^2=0, h_0h_2^2=0, h_0h_3^2!=0 in Ext^{3,17} over 266-row C^2_{17} rank 252); exact BigInt/Q Adams-Atiyah height-1 K-theory proof on S^{2m} U_f e^{4m} (m=1..32, Newton-identity chFromChern, Psi^2Psi^3=Psi^3Psi^2 => 2^m(2^m-1)mu_3=3^m(3^m-1)mu_2, v_2(3^m-1)>=m iff m in {1,2,4}, universal D_m matching e_C(eta)=1/2, e_C(nu)=1/12 & e_R(nu)=1/24, e_C(sigma)=e_R(sigma)=1/240, d=12 control D_6=504 forcing 8|mu_2, k=33 mutation passes m=5); exact Q pure-state boundary KP^2=S^d U_{h_K} D^{2d} (d=1,2,4,8) under diagonal & off-diagonal Spin_0(d+1,1) Jordan-Luders boosts P(M(+)e_3) preserving CW cells while breaking metric Hopf sphere ||Mz||^2!=1 & round S^d distances yet satisfying exact conformal Middle-Moufang intertwining (Mz)(Mz)^dag=P(M)(zz^dag) (vs S_16 zero-divisor (e_3+e_10)(e_6-e_15)=0 & explicit S_16 Middle-Moufang breakdown witness); 3 exact obstructions blocking any cone-to-e-invariant/cohomotopy functor: (i) exact Q perfectness dim [g,g]=dim g={8,16,35,78} for str_0(h_3(K))=Der(+)L_0 (full Der/L_0 closure verified, forcing Hom(Str_0,Q/Z)=Hom(Str_0,pi_{d-1}^s)=0), (ii) pi_{d-1}(K_d) annihilation (pi_0(SO(3))=0, pi_1(PU(3))=Z/3 coprime to Z/2, pi_7(F_4)=pi_7(E_{6(-26)})=0 via Mimura 1967 Table p. 131 & OP^2 CW exact sequence), (iii) exact Q spin-factor JSpin_{n+1} Lorentz boosts SO_0(n+1,1) at non-Hurwitz n=3,5,6,7,16',
  () => HomotopyBridgeAndStabilization.checkOp11HomotopyAndAdamsAudit().ok);

check('W-0046', 'Theorem 3 (OP-26 Renewed Hypothesis H [G01] boundary, Hodge filtration blindness & W-0044 interface independence, testing P-03 & P-04 over exact F_2, Z & Q): exact Q polynomial verification of [G01] Rem. 2.1 strict Sp(2) failure (dG_7=(1/2)G_4^2+12I_8-(1/8)lambda^2) vs Def. 2.4/Prop. 2.5 RHH pullback a_8^{(beta)}=(1/4)lambda^2+2beta I_8 (dG_7=(1/2)G_4^2+beta I_8; dropped-lambda^2 & beta=+1 mutations rejected), exact Prop. 3.16(iii) bulk factorization (1/2)G_4^2-I_8=30 A-hat_2-(1/2)ab (<ab>=60 A-hat[M]), & Atiyah-Singer quaternionic Dirac index ind_C(D_{E_+})=-3 A-hat[M] in 2Z <=> A-hat[M] in 2Z (Ex. 3.35); exact Z adjunction atlas across all 7 smooth CICY_4s in CP^N (all A-hat=2, I_8=chi/24, e(S_+)=0, w_6=0; exact 3-vs-4 parity split (1/2)<c_2 h^2>={45,55,63} odd [M_6,M_{2,5},M_{2,3,3} excluded] vs {54,64,72,80} even [M_{3,4},M_{2,2,4},M_{2,2,2,3},M_{2,2,2,2,2} admitted]) + 8 comparison 8-manifolds (K3xK3 A-hat=4, HP^2 A-hat=0 with explicit G_4=-u/2, S^4xS^4 A-hat=0 vs odd-A-hat excluded Hilb^2(K3) A-hat=3, symbolic Spin(7) consistency checks A-hat=1 & Bott B^8 A-hat=1); exact F_2 Wu/Cartan proof on H^*(M_6; F_2) (direct sqPolyF2 on h,h^2; Sq^2(rho_2(a))=0 <=> <a.h^2>==0 mod 2 <=> <[G_4].h^2>==45==1 mod 2; non-spin v_2=h mutation flips rule); first-principles Fermat sextic plane intersection (Pi^2=21, line=-4, pt=1, disjoint=0, sum=h^2), unconditional Meyer-theorem certification on T(M_6) (rank 854>=5, signature (2,852) => nonzero integral isotropic w in T(M_6) giving unconditional non-Hodge a_RHH+w on every smooth M_6) & synthetic Hodge-signature model L_9_model (7,0,0)/(8,1,0) certifying dual source-free (ab=120, N_{M2}=0) witnesses: primitive (2,2) Becker-Becker a_BB (a.h^2=-45, EXCLUDED) vs non-primitive a_RHH (a.h^2=-44, G_4.h^2=+1, ADMITTED) + direct P-03 witnesses (Hodge diamond b_4=2606, h^{3,1}=426, h^{2,2}=1752, tau=902; non-Hodge a_RHH+u_{40}+u_{31} ADMITTED; exact integral swap P_alg<->u_{40} & Pythagorean SO(2) rotation fixing h^2,Q,Sq^2); sharp P-04 refinement via exact Q Spin(8) triality on (V_8,S_+,S_-) (p_1 S_3-invariant, yet (I_8,e) spans faithful 2D S_3 irrep with I_8(V)+I_8(S_+)+I_8(S_-)=0, S^4xS^4 I_8(S_+-)=-+1/4, M_6 I_8(S_+)=-435/2 & direct 4 p_2(S_+)=-36360 => A-hat_2(S_+)[M_6]=103/8; bad-sign mutation rejected) + exact Q P-04 interface independence in h_3(O) (W(D_4) invariance, full 27x27 S_3 Jordan autos P23,P12; dims f_4=52, so(9)_1=36, so(8)=28, g_2=14; fixed dims 1,2,3,so(8)xZ_2=2,so(8)xS_3=1,6; dim(Im O)^{g_2}=0 & orbit rank 7; Spin(10) rank 5>4=rank(F_4) non-embedding); standing B(Z/2)^3 torsion control (Q_1=Sq^3=Sq^1 Sq^2 nonzero 6 monomials in H^7 vs torsion-free Q_1=0)',
  () => HomotopyBridgeAndStabilization.checkOp26RhhBoundaryAndInterfaceIndependence().ok);

check('W-0046', 'Theorem 4 (Track 5 cross-track consolidation W-0015/W-0016/W-0035/W-0037/W-0042..W-0045 -> W-0046 over exact Z & Q): (4A) exact BigInt Bernoulli / Adams-Atiyah / OP-22 unification proving D_2=12=(1/2)|im J_3| uniquely at k=1 (Bott realification 2k=2<3+v_2(1)=3) and D_{2k}===|im J_{4k-1}|={240,504,480,264,65520} for k=2..6 via LTE v_2(D_{2k})=min(2k,3+v_2(k)), unifying odd forced divisor 2^m(2^m-1)/D_m <=> v_2(3^m-1)>=m <=> non-split OP-22 Sigma^infty <=> m in {1,2,4} (d=2,4,8; even-only r mutation rejected at m=5); (4B) untwisted g^2=0 (L_alg inertia (7,0,0) => {0}) vs [G01] twisted RHH quadric a(lambda-a)=120 on Fermat sextic M_6 (3 distinct algebraic RHH witnesses a_RHH, b_RHH=lambda-a_RHH, swapped a_RhhSwap proving strict ellipsoid non-convexity & non-linearity: midpoints 675/2 & 130 != 120, sums 0 & non-Hodge sum failing tadpole); (4C) exact Q S_3-equivariant isomorphism Psi:span{e_1,e_2,e_3}->H^8(BSpin(8);Q) (det=-3/16, Psi(e_k)=p_1^2+I_8(rho_k), all 6x3=18 equivariance checks passing, sign-flip mutation rejected) vs Cartan generator H_2 in su(3)_c (729-pair Jordan Leibniz verified) deriving Cayley-Dickson involution gamma=exp(pi H_2)=I_27+2 H_2^2 in SU(3)_c subset G_2 subset Spin(8) (729-pair Jordan auto, commuting with all 6 S_3 autos, extracted 8x8 det(gamma|_{V_8})=+1, trivial in Out(Spin(8))=S_3, fixing p_1,p_2,I_8,e); (4D) computed cross-track compatibility across all 4 Track 5 seams (7 CICY_4 adjunction parities 3 odd/4 even, dim ker(gamma-I_27)=15, gamma fixing h_3(C_{e1}) pointwise & commuting with jordanQuadQ-derived Peirce Phi)',
  () => HomotopyBridgeAndStabilization.checkTrack5ConsolidationAndCrossBridge().ok);

for (const group of ['core', 'exploratory']) {
  if (!enabled(group)) continue;
  const { checks, failures: groupFailures } = stats[group];
  console.log(
    `\n${group.toUpperCase()}: ${checks - groupFailures}/${checks} checks passed` +
    (groupFailures === 0 ? '.' : `; ${groupFailures} FAILED.`),
  );
}
console.log(failures === 0
  ? `\nAll ${mode === 'all' ? 'enabled' : mode} checks passed.`
  : `\n${failures} enabled check(s) FAILED.`);
process.exit(failures === 0 ? 0 : 1);
