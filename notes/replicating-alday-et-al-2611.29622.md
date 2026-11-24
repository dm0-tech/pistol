# Replicating Alday et al. (arXiv:2611.29622): a staged plan for future agents

*Agent-written plan, 2026-11-24 (transcript T-2026-11-24-A). Companion to
W-0030. Nothing here has been run yet except the two facts marked
"checked". Read §0 before writing any code.*

## 0. What is and is not available (checked 2026-11-24)

- **The C++ program is not released.** Appendix B says the authors "used
  Claude Code (Opus 5.5) to implement a C++ program which performs steps
  (i)-(iii)". The paper's HTML has no code link and no
  code-availability statement, and the arXiv page links no repository.
  "Steal their C++" is therefore not possible. The options are to ask the
  authors or to re-implement from Appendix B.
- **Ancillary files are released**, at
  `https://arxiv.org/src/2611.29622v1/anc/`:
  - `parts2pt.m` (11 kB): the 22 parts of the two-point function. Each
    is `{name, jL, jR, c, R}`, with R the zero-mode integral at a fixed
    bulk point in the frame xᵢ·X = yᵢ·Y = 1, a polynomial in the weights
    and dot products. The true value is R/10752².
  - `parts3pt.m` (149 kB): the 25 parts of the three-point function, as
    `{name, jL, jR, c, placements, R}`. The parts V0V0V0-S vanish
    identically.
  - `integrateXY.nb` (52 kB, Wolfram 14.3): combines the parts with
    their weights and placements, and integrates over the bulk point
    (X, Y). It "produces the two-point result (4.36) and the three-point
    result (5.7)".
- **Licence:** the arXiv listing shows CC BY 4.0. Reuse is allowed with
  attribution. Cite the paper in every file derived from these, and keep
  the ancillary files in their own directory, unmodified.
- **Acquisition:** from this project's environments the cloud shell and
  the Mac shell were refused by the proxy (HTTP 403). The built-in
  browser can fetch the files, but cannot save them to disk. The owner
  should download the three files once by hand into
  `examples/external/alday2026/` (gitignored, or committed with a README
  naming licence and source; the owner decides).
- **Checked:** p = 4611686018427387817 is the largest prime below 2⁶²
  with p ≡ 1 (mod 4) (sympy, 2026-11-24). This is the prime of App. B.1.

## 1. The principle: replicate from the oracles inward

The paper publishes its *intermediate* results (the 47 parts) and its
*final* results (eqs. 4.36, 5.7, 5.8). So every stage below has an
oracle. Never trust a stage's output until it reproduces the published
numbers it feeds. This is the repo's machine-check discipline applied to
someone else's computation.

| Stage | Input | Output | Oracle | Tools | Cost |
|---|---|---|---|---|---|
| **R0. Final assembly** | the parts files | (4.36), 𝒞₀ = −π⁵/64 (5.7), ratio k₁k₂k₃/N² (5.8) | the paper's equations | Mathematica (run `integrateXY.nb` as is), *or* a port to Python/sympy | hours |
| **R1. Self-contained checks** | the paper's text | App. A.1 multiplicity table (Brauer–Klimyk over W(D₅), j ≤ 9); the BRST-exact test (3.55): −30 − (2/3)(−45) = 0; the zero-mode count 11 − 8 = 3 λ's, 16 − 11 = 5 θ's | the paper's tables and equations | Node or Python, exact arithmetic; fits `examples/` | a day |
| **R2. One part from scratch** | vertex operators (Fleury et al. 2026, cited in the paper), f_L, f_R (3.49), Z operators (3.40, A.3), T tensor (3.38) | the R of the *smallest* part, e.g. `V0V0V10-D` = (213264·k₃)/25 − (31959·k₃³)/25 | that line of `parts3pt.m` | symbolic (sympy/FORM); the term count is small for this part | days |
| **R3. The engine** | as R2 | all 47 parts | both parts files, line by line | C++ or Rust, following App. B: arithmetic in 𝔽ₚ, kinematic points, rational reconstruction (Wang/Monagan) with denominators' primes ≤ 13, check run at a second prime, CRT fallback; ring canonical form under cyclic and reflection symmetry (B.2) | weeks |
| **R4. Extension** | R3 plus an integrated vertex operator and α′-expanded OPEs | four-point amplitudes | the conjectured curvature expansion of the AdS Virasoro–Shapiro amplitude (Alday et al. 2022–23, Alday–Hansen 2023) | research | open problem |

## 2. Practical rules for the agent who does this

1. **Start with R0 and R1; stop and report before R2.** R0 proves the
   files are understood. R1 is cheap and lands in `examples/`. R2
   onwards is a research project in someone else's field, and needs an
   owner decision (§4).
2. **Read the unread parts first.** W-0030's intake did not read
   §2.3 beyond its opening, §3.1–3.4, §4, §5.1 or Appendices A.2–A.3,
   C, D, F. R2 needs §3.3–3.5, A.2–A.3 and the vertex operators from
   Fleury et al. (2026). Fetch the TeX source from
   `https://arxiv.org/src/2611.29622` for exact formulas; do not
   transcribe from rendered HTML.
3. **Parse, don't retype.** The `.m` files are plain Wolfram
   expressions (nested lists, rationals, `dot[x1, x2]`). A small parser
   to sympy is safer than copying numbers.
4. **Keep the ancillary data pristine.** Put derived artefacts beside
   them, never edit them, and record each file's SHA-256 on download.
5. **Every claimed reproduction is a check in `examples/run.mjs`** (or
   a separate runner if Mathematica or C++ is needed), labelled with the
   equation number it reproduces.
6. **Expect a sign or normalisation trap.** The paper fixes signs by
   positivity of the two-point function and fixes normalisations in the
   flat-space limit (App. C). A mismatch by a power of 2, −1/8 or
   10752² is a convention, not a refutation. Check App. C before
   declaring one.
7. **Credit and contact.** If R3 succeeds, or a discrepancy survives R0,
   tell the authors (their e-mails are on the paper) before saying so
   anywhere else.

## 3. What a successful replication would and would not show

- **Would show:** that the published parts and the final assembly are
  internally consistent (R0), that the uniqueness and BRST checks hold
  (R1), and that the zero-mode prescription reproduces the parts (R2–R3).
- **Would not show:** the α′-protection the paper assumes, or anything
  about the project's own claims. The analogy cards of W-0030 stay
  conjectural whatever this replication finds.

## 4. Scope note for the owner

This is the first computation in the project that belongs to another
field and runs at professional scale. R0 and R1 are cheap, and R1 is
squarely in the repo's style: a uniqueness theorem proved by a
Weyl-group count. That one is the direct analogue of the "no other way"
(W-0030, card 1). R2 onwards would take weeks and mostly teach
pure-spinor technique. It is worth doing only if the owner wants that
education, or wants to test card 4 (objectivity as integration over the
space of choices) on a real measure.
