# Intrinsic becoming: a real-rung pilot

**Status:** scoped calculation, not a selection theorem  
**Question tested:** does the real spinor square supply a direction that could
count as intrinsic time, without an externally supplied clock, stage order,
state, or frame?

## 1. Exact setup and source audit

Baez–Huerta construct \((n+2)\)-dimensional Minkowski spacetime from a normed
division algebra \(\mathbb K\) as
\[
V=\mathfrak h_2(\mathbb K),\qquad g(A,A)=-\det A,
\]
with spinors \(S_\pm=\mathbb K^2\).  For \(\mathbb K=\mathbb R\),
\[
A=\begin{pmatrix}t+x&y\\y&t-x\end{pmatrix},\qquad
g(A,A)=-t^2+x^2+y^2,
\]
so \(V=\operatorname{Sym}_2(\mathbb R)\) has signature \((2,1)\).
For the \(S_-\) bracket their formula is
\(\psi\mathbin{\cdot}\phi=\psi\phi^T+\phi\psi^T\).  We use its
half-polarization
\[
B(s,u)=\frac{su^T+us^T}{2},\qquad Q(s)=B(s,s)=ss^T.
\]
The harmless factor of two is stated here because it must not be mistaken for
extra structure.

Source: Baez and Huerta, “Division Algebras and Supersymmetry I,”
[arXiv:0909.0551v3](https://arxiv.org/abs/0909.0551), §3, especially the
matrix model, \(g(A,A)=-\det A\), and Proposition 9's two spinor brackets.
The Lorentzian brackets here are not the compact Spin(8) triality
trilinear discussed in §4 below.

## 2. What the square actually proves

For \(s=(a,b)^T\),
\[
Q(s)=\begin{pmatrix}a^2&ab\\ab&b^2\end{pmatrix},\qquad
\det Q(s)=0,\qquad \operatorname{tr}Q(s)=a^2+b^2.
\]
Thus every nonzero square is null and lies on the positive-trace sheet.
Conversely, every nonzero positive-semidefinite rank-one matrix has the form
\(ss^T\), uniquely up to \(s\mapsto-s\).  Finite sums of squares give exactly
the positive-semidefinite cone (by the real spectral theorem), which is the
closed future causal cone after declaring \(t=\operatorname{tr}(A)/2>0\).

The mixed bracket is not confined to that cone:
\[
B(e_1,e_2)=\frac12\begin{pmatrix}0&1\\1&0\end{pmatrix},\qquad
\det B(e_1,e_2)=-\frac14.
\]
It is spacelike.  The cone result belongs to the diagonal square and its
positive sums, not to the whole symmetric bilinear bracket.

The exact fixtures in `examples/src/intrinsic-becoming.mjs` check these
identities over an integer grid, including \(4\det B(e_1,e_2)=-1\).  The
general statements above rest on the displayed algebra and the spectral
theorem, not on finite enumeration.

## 3. Equivalence policy: the sign control

There is an equally equivariant square
\[
Q_-(s)=-ss^T.
\]
It selects the negative-trace null sheet.  The map \(A\mapsto-A\) preserves
\(\det A\), hence is an isometry of the underlying unoriented quadratic
space, and it intertwines \(Q\) with \(Q_-\).

More precisely, take objects to be triples \((S,V,Q)\) with the stated
quadratic form on \(V\), and an isomorphism to be a pair
\((\alpha,\beta)\) satisfying \(\beta Q=Q'\alpha\), with \(\beta\) an
isometry.  Then \((\mathrm{id}_S,-\mathrm{id}_V)\) identifies \(Q\) with
\(Q_-\) when all of \(O(2,1)\) is allowed.  The vector map
\(-\mathrm{id}_V\) is time-reversing and has determinant \(-1\).  Even
restricting to proper Lorentz maps is insufficient: for
\(R=\operatorname{diag}(1,-1)\) on \(S\),
\[
\alpha(s)=Rs,\qquad \beta(A)=-RAR^T
\]
has \(\det(\beta)=+1\), reverses the trace sheet, and obeys
\(\beta Q=Q_-\alpha\).  It lies outside the orthochronous identity
component.

Therefore:

- with quadratic spaces and all \(O(2,1)\)-isometries as the allowed
  morphisms, the two squares are equivalent;
- they remain equivalent if one fixes spatial orientation but permits the
  time-reversing component of \(SO(2,1)\);
- with \(SO_0(2,1)\), equivalently proper orthochronous/cone-preserving
  vector morphisms and their Spin lifts, they are inequivalent—but that
  category has already supplied the orientation that calls one sheet
  future.

The real square canonically supplies a *pair of opposite cone choices up to
unoriented equivalence*.  It does not by itself name one “future.”  This is
the pilot's cheapest false control against reading positivity as intrinsic
temporal orientation.

## 4. Triality and three-role controls

Two further controls prevent the calculation from carrying more weight than
it earns.

1. **Compact \(\operatorname{Spin}(8)\).**  Its vector and two half-spin
   representations are three inequivalent eight-dimensional modules for the
   fixed group; the outer \(S_3\) permutes their isomorphism classes.  An
   identification of a spinor module with the vector module is additional
   data, and the Euclidean vector norm has no nonzero null vectors.  Triality
   is therefore not, by itself, the real-rung causal-square result.  This is
   a control only against the claim “three triality roles produce causality,”
   not a like-for-like replacement for the Lorentzian same-chirality bracket.
   See
   Baez, “The Octonions,”
   [arXiv:math/0105155](https://arxiv.org/abs/math/0105155), §2.4.
2. **Three readable slots.**  The relation \(a+b=c\) can be read as
   \(a+b=c\), \(c-a=b\), or \(c-b=a\) in both \(\mathbb Z/2\) and
   \(\mathbb Z/3\).  In fact these rearrangements agree in every group; the
   machine fixture merely exhausts two inequivalent finite examples.  Three
   mutually recoverable roles do not select a unique ambient structure.

The first control violates Lorentzian signature and a chosen identification
of the three modules.  The second violates almost every geometric hypothesis:
it retains only ternary readability.  If an argument for intrinsic becoming
also “proves” either control is the desired geometry, it has proved too much.

## 5. Scoped outcome

**Input from the sourced construction:** the Lorentzian quadratic space,
the spinor representation, and its equivariant bracket.

**Derived by the calculation:** the diagonal square's rank-one null-sheet
image and, after finite positive summation, the corresponding
positive-semidefinite cone.  Calling this cone temporal is not part of the
derivation.

**Borrowed by an interpretation:** which sheet is future; a duration
parameter; an event or transition; an executor; an initial condition; and
the claim that the cone is actuality rather than a representation of
allowed vectors.

So the real rung is a useful candidate for a distinguished causal cone
*once an orientation policy is fixed*.  It is not yet a mechanism of execution,
duration, or event, and it does not select a unique geometry.  Its strongest
result for the repo's wager is negative but informative: the spinor square
exhibits how a causal cone can arise algebraically while the sign
control pinpoints the residual choice that a genuine intrinsic-time argument
must remove without putting it into the allowed morphisms.
