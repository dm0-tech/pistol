# Red-leg review: intrinsic becoming at the real rung

- **Reviewed commit:** `95d6fc5`
- **Reviewer/tool identity:** Cursor general-purpose reviewer
- **Method:** authorship-blind artifact review; the reviewer received the
  commit and named artifacts, not the plan or author rationale
- **Attacks assigned:** clean-room rederivation of the real spinor square;
  sign-equivalence and connected-component attack; compact Spin(8)
  comparison; source/chirality/normalization audit; finite-fixture and
  interpretive-overclaim audit; \(\mathbb Z/2\) versus \(\mathbb Z/3\)
  control
- **Initial result:** 2 Breaks, 4 Underpriced, 1 Preference
- **Disposition:** all Breaks and Underpriced findings repaired; Preference
  incorporated

## Clean-room hinge rederivation

Given only \(Q(s)=ss^T\), \(s=(a,b)^T\), and
\(g(A,A)=-\det A\), the reviewer independently obtained
\[
(t,x,y)=((a^2+b^2)/2,(a^2-b^2)/2,ab),
\qquad t^2-x^2-y^2=0.
\]
For \(s\ne0\), \(t>0\). Conversely, every positive-trace null matrix is
positive-semidefinite of rank one and hence \(ss^T\), uniquely up to sign.
The spectral theorem makes every \(2\times2\) positive-semidefinite matrix
a sum of at most two such squares. The reviewer also rederived
\(\det B(e_1,e_2)=-1/4\). The algebraic hinge passed.

## Findings and repairs

### Break 1 — Lorentzian bracket conflated with compact Spin(8) triality

`W-0007` moved from the Lorentzian same-chirality brackets
\(S_\pm\otimes S_\pm\to V\) in d = 3, 4, 6, 10 to
\(8_s\otimes8_c\to8_v\) as though the latter were the d = 10
specialization. They are different constructions: d = 10 uses real
16-dimensional spinors and a 10-dimensional vector module; compact Spin(8)
has the invariant trilinear
\(8_v\otimes8_s\otimes8_c\to\mathbb R\).

**Repair:** separated the constructions in `W-0007` and in the pilot note.
Triality remains a stronger three-role candidate and a narrow false control,
not the d = 10 Lorentzian bracket.

### Break 2 — wrong source section

Baez, *The Octonions* discusses the three Spin(8) representations and
triality in §2.4, not §4.1.

**Repair:** corrected the note, W-0007 verification and source headers, and
`wiki/INDEX.md` to §2.4.

### Underpriced 1 — equivalence category not fully typed

\(-\mathrm{id}_V\) is a time-reversing determinant-\(-1\) element of
\(O(2,1)\). Merely requiring proper Lorentz maps is still insufficient:
with \(R=\operatorname{diag}(1,-1)\),
\[
\alpha(s)=Rs,\qquad\beta(A)=-RAR^T
\]
gives a determinant-\(+1\), time-reversing vector map and
\(\beta Q=Q_-\alpha\). The equivalence disappears only in the
orthochronous identity component (or after fixing the causal cone).

**Repair:** defined morphisms of triples \((S,V,Q)\), distinguished
\(O(2,1)\), the proper time-reversing component, and \(SO_0(2,1)\), and
added an exact fixture for the proper time-reversing intertwiner.

### Underpriced 2 — fixture scope

The finite code samples 24 squares and selected sums. It does not prove
surjectivity onto the cone, the spectral theorem, equivariance, or a
classification.

**Repair:** retained the displayed algebra and spectral theorem as the
general proof, described the code only as exact fixtures, and narrowed the
check wording to “sampled sums remain causal.”

### Underpriced 3 — inputs described as supplied conclusions

The Lorentzian quadratic space and bracket are sourced inputs, not outputs
derived by the pilot.

**Repair:** split the outcome into “input from the sourced construction”
and “derived by the calculation,” and replaced “intrinsic direction” by
the narrower “candidate causal cone once an orientation policy is fixed.”

### Underpriced 4 — Spin(8) control scope

Compact Spin(8) is mathematically accurate as a counterexample to “triality
alone produces causality,” but not a like-for-like replacement for the
Lorentzian same-chirality square: it deliberately violates Lorentzian
signature and lacks that square.

**Repair:** stated the violated hypotheses and narrowed the control to the
triality-only claim.

### Preference — finite group control

The three rearrangements of \(a+b=c\) agree in every group, not only
\(\mathbb Z/2\) and \(\mathbb Z/3\).

**Repair:** stated the general fact and retained the two inequivalent finite
groups as cheap executable witnesses that three readable roles do not
select an ambient structure.

## Remaining assumptions and scoped outcome

The pilot does not select a category of \((S,V,Q)\)-triples from the wager;
it compares explicit equivalence policies. It does not derive spatial
orientation, time orientation, a Spin structure, execution, duration, an
event, an initial condition, or unique geometry. Compact Spin(8) controls
triality rhetoric only. The surviving result is exact but narrow: after a
Lorentzian bracket is supplied, its real diagonal square yields one
rank-one null sheet and its positive-sum cone; an allowed time-reversing
equivalence exchanges it with the opposite sheet.
