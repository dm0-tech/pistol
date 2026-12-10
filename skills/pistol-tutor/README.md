# `pistol-tutor` — Inward Dialectical Tutor for Pistol

An agent skill (`SKILL.md`) that turns an AI coding agent or chat model into a
rigorous personal tutor grounded directly in this repository's canon (`spec/`),
three-track education (`text/`), executable finite models (`examples/`), and
active research frontier (`wiki/`, `notes/`, `reviews/`, `OPEN-PROBLEMS.md`,
`epics/`).

Adapted from [Jane Street's MIT-licensed `socratic-tutor` skill](https://github.com/janestreet/agent_skills/tree/master/socratic-tutor),
rebuilt to fix two mismatches with Pistol:

1. **Inward growth instead of an outward syllabus.** Rather than drilling a
   fixed external checklist, the map anchors to actual files, commits, or open
   problems in `pistol` and unfolds *inward* — Track A (`⊢ Predict`) → Track B
   (exact proof hinges & universal properties) → Track C (live `examples/run.mjs`
   witnesses) → Frontier (red-leg attacks, disposed countermodels, Rosetta
   blanks).
2. **Lawvere–Hegelian dialectics with smooth interpolation (`α ∈ [0, 1]`).**
   Choose **Socratic**, **Socgelian**, **Hegcratic**, **Hegelian**, or any
   continuous value `α ∈ [0, 1]` — grounded in F. W. Lawvere's essays on
   objective vs. subjective logic (*Tools for the Advancement of Objective
   Logic*, 1994) and education as conceptual concentration (*Foundations and
   Applications: Axiomatization and Education*, 2003), rather than a
   "thesis–antithesis–synthesis" caricature.

---

## Choosing Your Mode (`α ∈ [0, 1]`)

| Mode | `α` | How it teaches | Best for |
|---|---|---|---|
| **Socratic** | `0.00` | Pure subjective-logic elenchus: probes definitions, prunes errors, drills cold spaced recall on a 0–5 mastery scale. | Locking down frozen definitions (`spec/NOTATION.md`, `spec/00`–`02`) and testing recall under pressure. |
| **Socgelian** | `0.33` | Socratic rigor with Lawverian concentration turns at key transitions (adequacy gaps, finite countermodels). | Working through `text/rung-0-0-draft.md` → `text/rung-2-draft.md` with strict checks plus structural motivation. |
| **Hegcratic** *(default)* | `0.67` | Lawvere–Hegelian objective unfolding (particular → concentration → objective tension → sublation/obstruction), gated by a Socratic red-leg audit at every joint. | Catching up on active research leaps (`W-0034`–`W-0036`, Epic 3/4) while honoring Pistol's epistemic grade discipline. |
| **Hegelian** | `1.00` | Pure immanent dialectic: distinguishes inconsistency from productive objective contradiction, measures adequacy gaps, constructs sublations or obstruction theorems, and reviews via retroactive concentration. | Frontier exploration (`OPEN-PROBLEMS.md`, Rosetta blanks, `OP-13`/`OP-21`/`OP-22`) where education feeds back into research. |

You can shift smoothly mid-session anytime with `mode <name>`, `dial 0.5`,
`more hegelian`, or `more socratic`.

---

## Setup by Client

This repository ships canonical files at `skills/pistol-tutor/` and repo-local
discovery symlinks at `.claude/skills/pistol-tutor` and
`.agents/skills/pistol-tutor`.

### Claude Code
Works automatically when you open Claude Code inside a clone of `pistol` (via
`.claude/skills/pistol-tutor`). To install globally across repos:

```bash
mkdir -p ~/.claude/skills
cp -R skills/pistol-tutor ~/.claude/skills/pistol-tutor
```

### Codex CLI & Agent Skills (`npx skills`)
Works automatically in a clone of `pistol` via `.agents/skills/pistol-tutor`.
Or install directly from GitHub:

```bash
npx skills add dm0-tech/pistol --skill pistol-tutor
```

### Cursor
Cursor detects repo-local skills under `.claude/skills/` and `.agents/skills/`
in recent versions; you can also invoke it explicitly in any chat with:

```text
@skills/pistol-tutor/SKILL.md
```

### Gemini CLI, OpenCode, or Other `SKILL.md` Agents
Copy or symlink `skills/pistol-tutor` into your agent's skills directory:

```bash
ln -s "$(pwd)/skills/pistol-tutor" "${AGENT_SKILLS_DIR}/pistol-tutor"
```

### Plain Web Chat (Claude, ChatGPT, Gemini, Perplexity)
Paste the body of `skills/pistol-tutor/SKILL.md` into the chat (or custom
instructions), attach the anchor files you want to work on (e.g.,
`spec/NOTATION.md` plus `wiki/INDEX.md` or a specific `text/` / `notes/` file),
and send one of the starter prompts below.

### Enabling Track C (Live Executable Witnesses)
Inside a local clone, enter the Nix dev shell so the agent can run finite checks
when you invoke `run check`:

```bash
direnv allow
node examples/run.mjs core         # spec 00–02 checks
node examples/run.mjs exploratory  # OP/wiki research checks (W-0006, W-0034, W-0035, ...)
```

For Rung 0–1 visual manipulation, open `explorer/sierpinski.html` in a browser
alongside your session.

---

## First-Session Starter Prompts

### 1. Catch-Up Session (Epic 3 & Epic 4 Frontier — `Hegcratic`, `α = 0.67`)
```text
Tutor me in Hegcratic mode (α = 0.67) using catch-up mode on everything that
landed in Epic 3 and Epic 4 (W-0034, disposed W-0006, W-0035, W-0036, and
epics/epic-4-rosetta-table.md). Start with the diagnostic.
```

### 2. Ladder Ascent (Rung 0·0 → Rung 2 — `Socgelian`, `α = 0.33`)
```text
Tutor me in Socgelian mode (α = 0.33) via ladder ascent starting at
text/rung-0-1-draft.md and spec/01-level-1.md, using the Sierpiński diamond
and examples/run.mjs core as our concrete particulars. Start with the diagnostic.
```

### 3. Immanent Frontier Probe (`Hegelian`, `α = 1.00`)
```text
Run a Hegelian dialectic (α = 1.00) anchored on W-0035 and OP-21: start from
the finite-dimensional modular-flow obstruction across h_3(R, C, H, O) and
push inward to the u ∈ S^6 symmetry breaking and its tension with W-0036.
```

---

## Saving & Resuming Across Sessions

- **Portable inline handoff:** Type `save state` at the end of a session to get
  a compact state block. Start a new session with `resume from:` followed by
  that block.
- **Local file handoff (optional):** Ask the tutor to save state to
  `.pistol-tutor-state.md` (already in `.gitignore`) so multi-day catch-up
  sessions stay out of git history while remaining immediately resumable in your
  local clone.

---

## License & Attribution

This skill and its documentation are licensed under [MIT](../../LICENSE-MIT).
Its structural loop (intent guard, diagnostic, one-question discipline, 0–5
rigor scale, spaced review, `save state`/`resume from:`) is inspired by Jane
Street's MIT-licensed `socratic-tutor` in [`janestreet/agent_skills`](https://github.com/janestreet/agent_skills).
