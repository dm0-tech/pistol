# Hypothesis H evades torsion integral-Hodge obstructions via MU, but does not bridge smooth cobordism to algebraic cycles

- **ID:** W-0032
- **Provenance:** sourced (Totaro 1997; Soulé–Voisin 2005; Braun–Valandro 2021; Braun–Fortin–Lopez Garcia–Villaflor Loyola 2024; Sati–Schreiber) + human-conjecture (Hypothesis H vs. Hodge irony; rising-sea inquiry) + llm-derived (S⁴ → Mfr → MU → Hℤ factorization and boundary split)
- **Verification:** source-audited (Totaro 1997; Soulé–Voisin 2005; Braun et al. 2024; Sati–Schreiber; Schreiber `[G01]` 2026-12-27 proofs manuscript `Completing-11D-Supergravity-I.pdf` Rem. 2.1, Def. 2.4, Prop. 3.16, Exs. 3.33 & 3.35); unverified (tangentially twisted MU compatibility on torsion varieties; independent reproof/Lean check of `[G01]`)
- **Grade:** established (untwisted MU factorization; Fermat sextic ℤ[1/6]-vs-ℤ gap; framed cobordism ≠ algebraic cycles) / claimed (`[G01]` RHH replacement of strict Sp(2)-Hypothesis H and Prop. 3.16 / Ex. 3.33 primitive-(2,2) parity exclusion on smooth sextic slabs) / open (twisted MU compatibility on torsion varieties; non-slab / generalized CY₄ flux lifts) / conjectural (cohesive-motivic bridge)
- **Sources:** Burt Totaro, *Torsion algebraic cycles and complex cobordism*, J. Amer. Math. Soc. 10 (1997), no. 2, 467–493, [arXiv:alg-geom/9609016](https://arxiv.org/pdf/alg-geom/9609016); C. Soulé and C. Voisin, *Torsion cohomology classes and algebraic cycles on complex projective manifolds*, Adv. Math. 198 (2005), no. 1, 107–127, [arXiv:math/0403254](https://arxiv.org/html/math/0403254); Olivier Benoist and John Christian Ottem, *Failure of the integral Hodge conjecture for threefolds of Kodaira dimension zero*, Comment. Math. Helv. 95 (2020), [arXiv:1802.01845](https://arxiv.org/html/1802.01845v3); Andreas P. Braun and Roberto Valandro, *G₄ flux, algebraic cycles and complex structure moduli stabilization*, JHEP 01 (2021) 207, [arXiv:2009.11873](https://ar5iv.labs.arxiv.org/html/2009.11873); Andreas P. Braun, Hugo Fortin, Daniel Lopez Garcia, and Roberto Villaflor Loyola, *More on G-flux and General Hodge Cycles on the Fermat Sextic*, JHEP 06 (2024) 046, [arXiv:2401.00470](https://arxiv.org/html/2401.00470); Hisham Sati and Urs Schreiber, [*Introduction to Hypothesis H*](https://ncatlab.org/schreiber/files/IntroductionHypothesisH-231229c.pdf) (2023/2025); Urs Schreiber, *Completing 11D Supergravity (I): Twisted Cohomotopy and Hořava–Witten Theory* (`[G01]`, [95-page proofs manuscript, 2026-12-27](https://www.dropbox.com/scl/fi/fpnmi96moo8qxkmh74j20/Completing-11D-Supergravity-I.pdf?rlkey=almupdlzotlmn21x6o6kxtn7t&st=alm00zvg&dl=1), Rem. 2.1, Def. 2.4, Prop. 3.16, Exs. 3.33 & 3.35); Tetsuji Shioda, *The Hodge conjecture for Fermat varieties*, Math. Ann. 245 (1979), 175–184; Eduardo Cattani, Pierre Deligne, and Aroldo Kaplan, *On the locus of Hodge classes*, J. Amer. Math. Soc. 8 (1995), no. 2, 483–506
- **Transcript:** T-2026-12-06-A
- **Cross-refs:** OP-26; OP-21; OP-22; W-0008; W-0021; W-0024; [W-0028](w-0028-s4-born-reading-needs-symmetry-reduction.md); [W-0031](w-0031-k-from-m-small-cyclification.md); [W-0033](w-0033-i8-project-vertical-obstruction-watch.md)
- **Status:** draft

## Statement

In M-theory compactifications on a smooth Calabi–Yau fourfold \(X\),
supersymmetric Minkowski \(G_4\)-fluxes satisfy
\(G_4 \in H^{2,2}_{\mathrm{prim}}(X)\) together with shifted integral
quantization (e.g. \(G_4 + \frac{1}{2}c_2(X) \in H^4(X, \mathbb{Z})\),
specializing to \(G_4 + \frac{1}{2}H^2 \in H^4(X, \mathbb{Z})\) on the
Fermat sextic in \(\mathbb{CP}^5\)). Physics flux-construction programs
therefore run directly into the **integral** Hodge conjecture for
codimension-2 cycles, which fails in general for both torsion reasons
(Atiyah–Hirzebruch 1962; Soulé–Voisin 2005; Benoist–Ottem 2020) and
non-torsion divisibility reasons (Kollár; Soulé–Voisin 2005, §2).

Under untwisted 4-cohomotopy (the flat-spacetime shadow of Hypothesis H),
the Hurewicz/character map into ordinary integral cohomology factors
through stabilization into framed cobordism and the complex-cobordism
unit map \(\mathbb{S} \to MU \to H\mathbb{Z}\):

\[
\pi^4(X) = [X, S^4] \xrightarrow{\;\Sigma^\infty\;} M\mathrm{fr}^4(X) = [X, \Omega^\infty\Sigma^4\mathbb{S}] \xrightarrow{\;\mathbb{S}\to MU\;} MU^4(X) \longrightarrow H^4(X, \mathbb{Z}).
\]

Independently, Totaro (1997) proves that for every smooth complex
algebraic variety \(X\), the cycle class map from codimension-2
algebraic cycles modulo algebraic equivalence to \(H^4(X, \mathbb{Z})\)
factors canonically through \(MU^4(X) \otimes_{MU^*} \mathbb{Z}\),
systematizing all Atiyah–Hirzebruch topological torsion obstructions to
the integral Hodge conjecture. Consequently:

1. **Torsion convergence (established for untwisted \(S^4\)).** Every
   integral class in the image of untwisted 4-cohomotopy
   \(\pi^4(X) \to H^4(X, \mathbb{Z})\) automatically lifts to
   \(MU^4(X)\) and therefore evades every Atiyah–Hirzebruch/Totaro
   torsion obstruction to algebraicity.
2. **Torsion-free fourfold boundary (established).** When
   \(H^*(X, \mathbb{Z})\) is torsion-free — as on the Fermat sextic
   fourfold \(X \subset \mathbb{CP}^5\) — Totaro's ring
   \(MU^*(X)\otimes_{MU^*}\mathbb{Z}\) coincides with
   \(H^*(X, \mathbb{Z})\), so the \(MU\) factorization filters nothing.
   On the Fermat sextic, Braun–Fortin–Lopez Garcia–Villaflor Loyola
   (2024, Theorems 1–2 and §3.4) prove the \(\mathbb{Z}[\frac{1}{6}]\)-Hodge
   conjecture alongside Shioda's rational Hodge theorem, yet show that
   their rational-generating algebraic cycles fail to generate all of
   \(H^{2,2}(X) \cap H^4(X, \mathbb{Z})\). Non-torsion counterexamples
   to the integral Hodge conjecture (Kollár; Soulé–Voisin 2005) likewise
   already lift to \(MU^4(X)\). Any cohomotopical constraint on
   torsion-free Calabi–Yau fourfolds must therefore come from unstable
   nonlinear obstructions in \(S^4 \to \Omega^\infty\Sigma^4\mathbb{S}\)
   (such as Whitehead-product / \(G_4 \wedge G_4\) integrality), not
   from \(MU\)-torsion.
3. **Tangential twist and Renewed Hypothesis H ("RHH") boundary (updated 2026-12-31; claimed / open).**
   Original strict tangentially \(\mathrm{Sp}(2)\)-twisted 4-cohomotopy
   (\(\pi^4_J(X)\)) produced shifted integrality
   \(G_4 + \frac{1}{4}p_1 \in H^4(X, \mathbb{Z})\), but as
   [W-0033](w-0033-i8-project-vertical-obstruction-watch.md) records from
   Schreiber's Dec 31 `[G01]` release (`Completing-11D-Supergravity-I.pdf`,
   Rem. 2.1), the strict \(\mathrm{Sp}(2)\) twist fails curvature-corrected
   admissibility by a spurious \(-\frac{1}{8}\lambda^2\) summand and wrong
   \(I_8\) coefficient. `[G01]` replaces it with **Renewed Hypothesis H**
   (RHH, Def. 2.4: weakly tangentially twisted 4-Cohomotopy
   \(S^4 \sslash \widehat{\mathrm{Spin}(10)} \to B\mathrm{Spin}(10)\)).
   Directly on this entry's torsion-free CY₄ testbed, RHH's Prop. 3.16(iii)
   and Ex. 3.33 (pp. 52–54) impose the unstable Steenrod-square condition
   \(\mathrm{Sq}^2\rho_2(a) = 0\) (from \(H^6(B\mathrm{Sp}(1);\mathbb{F}_2)=0\)),
   which forces \(\langle [G_4] h^2, [M]\rangle \in 2\mathbb{Z}+1\) (odd)
   on **any** smooth sextic fourfold \(M \subset \mathbb{CP}^5\) — thereby
   **excluding every primitive \((2,2)\) supersymmetric Becker–Becker flux**
   (\(h\cdot [G_4] = 0\)) on a slab over \(M\) (demonstrated explicitly on
   the Fermat sextic using Braun–Valandro planes). Rather than selecting
   algebraic primitive \((2,2)\) cycles, the unstable RHH obstruction is
   purely topological (blind to the \((p,q)\) Hodge filtration) and clashes
   with primitive \((2,2)\) supersymmetry on sextic fourfolds. Meanwhile,
   how the weak tangential twist interacts with \(MU\)-orientation on
   projective varieties with torsion cohomology remains unverified (just as
   [W-0031](w-0031-k-from-m-small-cyclification.md) warns for K-from-M),
   and `[G01]`'s proofs and 1.9 MB Lean archive remain unverified here.
4. **Smooth cobordism versus algebraic cycles (established mismatch).**
   By the Pontryagin–Thom theorem, 4-cohomotopy classifies cobordism
   classes of normally framed smooth codimension-4 submanifolds. Smooth
   cobordism does not supply holomorphic \((2,2)\) rigidity or
   polynomial subvarieties. Lawvere–Schreiber's differential-cohesive
   "rising sea" and Grothendieck's motivic/Hodge-theoretic "rising sea"
   (pure motives, Hodge filtrations, Cattani–Deligne–Kaplan algebraicity
   of Hodge loci) live in different ambient categories; no functorial
   bridge from Hypothesis H to the Hodge conjecture is established.

## Context

This entry arises from the owner's test of whether a deeper
understanding of M-theory — and specifically Hypothesis H — could soften
the Hodge conjecture in the spirit of Grothendieck's rising sea, and
what that implies for Pistol's thesis on the geometry nature is forced
to use (`objective-logic-roadmap.md` §1.2, OP-21).

It exposes a failure mode complementary to three existing wiki threads:

- **Parallel to W-0028:** bare \(S^4\)-cohomotopy supplies neither
  Mosseri–Dandoloff's complex-structured two-qubit bipartition nor
  holomorphic algebraic-cycle rigidity.
- **Parallel to [W-0031](w-0031-k-from-m-small-cyclification.md):** nonabelian cohomotopy compares to
  abelian cohomology theories (`K`-theory in W-0031; \(MU\) and
  \(H^4(-, \mathbb{Z})\) here) via lossy comparison maps, not
  equivalences, and the tangential twist is a distinct boundary in both.
- **Parallel to W-0021 and W-0024:** M-theory on \(G_2\)-manifolds uses
  octonionic associator calibrations to select associative 3-cycles
  (W-0021), while \(S^6\) exposes the clash between \(G_2\)-invariance
  and complex integrability (W-0024, W-0008). Calabi–Yau fourfold
  compactifications expose the analogous clash between smooth
  cohomotopical flux quantization and holomorphic \((2,2)\) algebraic
  cycles.

## Evidence, scoped

- **Claim:** Untwisted 4-cohomotopy fluxes factor through \(MU^4(X)\)
  and therefore evade all Atiyah–Hirzebruch/Totaro torsion obstructions
  to the integral Hodge conjecture, while leaving torsion-free
  divisibility obstructions, tangentially twisted compatibility, and
  holomorphic algebraicity unresolved.
- **Ambient setting and hypotheses:** Smooth complex projective
  manifolds \(X\) (with Calabi–Yau fourfolds, specifically the Fermat
  sextic in \(\mathbb{CP}^5\), as the M-theory testbed); untwisted
  \(\pi^4(X) = [X, S^4]\) versus tangentially \(J\)-twisted
  \(\pi^4_J(X)\); cycle class map on \(CH^2(X)/\mathrm{alg}\) into
  singular cohomology \(H^4(X, \mathbb{Z})\).
- **Conclusion:** Record a genuine topological convergence at the
  \(MU\)-torsion level alongside three explicit boundaries that separate
  Hypothesis H from the rational and integral Hodge conjectures.
- **Depends on:** Pontryagin–Thom identification of cohomotopy with
  framed cobordism; ring-spectrum unit \(\mathbb{S} \to MU \to H\mathbb{Z}\);
  Totaro (1997) factorization of algebraic cycle classes through
  \(MU^*(X) \otimes_{MU^*} \mathbb{Z}\); Braun et al. (2024) Fermat
  sextic results; Sati–Schreiber statement of Hypothesis H.
- **Evidence, with scope:** Source audit of Totaro (1997), Soulé–Voisin
  (2005), Benoist–Ottem (2020), Braun–Valandro (2021), Braun et al.
  (2024), and Sati–Schreiber (*Introduction to Hypothesis H*); standard
  algebraic-topology factorization
  \(S^4 \to \Omega^\infty\Sigma^4\mathbb{S} \to \Omega^\infty\Sigma^4 MU \to K(\mathbb{Z}, 4)\).
  No independent reconstruction of the Fermat sextic Gröbner/residue
  computations, no twisted-spectrum calculation, and no authorship-blind
  red leg yet.
- **Additional bridge or choice:** Passing from untwisted \(S^4\) to
  tangentially \(J\)-twisted 4-cohomotopy; supplying complex/Kähler
  structure and supersymmetry (\(G_4 \in H^{2,2}_{\mathrm{prim}}(X)\))
  from outside the cohesive modal ladder; any functorial bridge between
  smooth cohesive geometry and pure motives/algebraic cycles.
- **What this does not establish:** That Hypothesis H proves or implies
  the rational or integral Hodge conjecture; that unstable 4-cohomotopy
  filters out non-algebraic classes on torsion-free Calabi–Yau
  fourfolds; or that the cohesive modal ladder forces complex-algebraic
  geometry.
- **Best current counterexample attempt:** Two distinct checks already
  bound the claim: (a) Kollár's and Soulé–Voisin's non-torsion
  counterexamples to the integral Hodge conjecture lift to \(MU^4(X)\),
  proving \(MU\)-liftability is insufficient for algebraicity;
  (b) torsion-free Calabi–Yau fourfolds (e.g. the Fermat sextic) make
  \(MU^*(X) \otimes_{MU^*} \mathbb{Z} \cong H^*(X, \mathbb{Z})\),
  showing the \(MU\) factorization is vacuous on the primary M-theory
  fourfold testbed.

## What would change the labels

- **Upgrade (twisted check):** Compute explicitly whether the
  tangentially \(J\)-twisted character
  \(\pi^4_J(X) \to H^4(X, \mathbb{Z}) + \frac{1}{2}c_2(X)\) preserves
  an appropriate twisted-\(MU\) / Steenrod filtration on projective
  varieties with torsion cohomology and nontrivial \(c_2(X)\).
- **Upgrade (torsion-free fourfold test):** Determine the exact image of
  unstable \(\pi^4_J(X) \to H^4(X, \mathbb{Z}) + \frac{1}{2}c_2(X)\) on
  a concrete Calabi–Yau fourfold (such as the Fermat sextic) and test
  whether its unstable obstructions interact nontrivially with the
  finite-index gap between algebraic 2-cycles and
  \(H^{2,2}(X) \cap H^4(X, \mathbb{Z})\).
- **Refute / dispose the cohesive-motivic bridge:** Show that on
  Calabi–Yau fourfolds the image of \(\pi^4_J(X)\) is completely blind
  to the \((p,q)\) Hodge filtration (acting uniformly across
  \((4,0) \oplus (2,2) \oplus (0,4)\) classes) and imposes no
  divisibility constraint beyond quadratic tadpole integrality.

## Log

- 2026-12-06 — created from session T-2026-12-06-A; Totaro (1997), Soulé–Voisin (2005), Benoist–Ottem (2020), Braun–Valandro (2021), Braun et al. (2024), and Sati–Schreiber source-audited; untwisted \(S^4 \to MU \to H\mathbb{Z}\) factorization and three explicit boundaries recorded; twisted \(J\)-cohomotopy compatibility unverified and not yet red-legged; initial status draft.
- 2026-12-31 — updated point 3 and metadata to cross-link Schreiber's `[G01]` release (`Completing-11D-Supergravity-I.pdf`, tracked in `W-0033`): strict tangential `Sp(2)`-Hypothesis H fails curvature-corrected admissibility (Rem. 2.1) and is replaced by Renewed Hypothesis H (Def. 2.4), whose Prop. 3.16(iii) / Ex. 3.33 Steenrod-square condition \(\mathrm{Sq}^2\rho_2(a) = 0\) forces \(\langle [G_4] h^2, [M]\rangle\) odd on every smooth sextic fourfold \(M \subset \mathbb{CP}^5\), excluding all primitive \((2,2)\) supersymmetric Becker–Becker fluxes on a slab over \(M\) while remaining blind to the \((p,q)\) Hodge filtration.
