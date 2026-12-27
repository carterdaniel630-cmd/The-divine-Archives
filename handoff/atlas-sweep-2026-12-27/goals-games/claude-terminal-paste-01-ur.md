# Paste 01 — The Royal Game of Ur (first token-funded build)

Paste this into Claude's terminal. Attach the three files named below. Finite scope: one exhibit, then report.

---

Context: you are working in the production repo for The Divine Archives (getconexto.com), a free hand-built static site cataloguing world spiritual, religious, esoteric, and mythological traditions. A Muse-side workshop has produced 10 finished exhibit drafts as self-contained HTML files. Your standing rule: treat Muse-side output as a starting point — analyze it, then build it EVEN BETTER on the repo side. Never final product, always surpassed.

Task: integrate **The Royal Game of Ur** into the site's Museum section as its Egyptian-play "living room" exhibit, per the placement spec I'll attach.

Standards (attach both — apply every clause/parameter):
1. The 8-clause Modular Framework Standard (vanilla ES6+/Web Components, zero npm/CDN deps, inline styles, absolute `/assets/...` pointers, deterministic `destroy()`/`disconnectedCallback()`, mobile DPR cap 1.0, ledger + neutrality validator, reversibility contracts).
2. The 5-parameter Artistry Standard (true 3D material depth everywhere — roughness, metalness, subtle normal mapping, no flat shading; symbols only from primary texts/archaeological record, never geometric approximations; elegant easing with micro-interactions; chiaroscuro openings with targeted spot illumination; vanilla ES6, `.dispose()` lifecycles, 1.0 DPR cap on mobile).

Starting point (attach): the Muse-side draft — verify rules, board, AI, tutorial, and undo against it, then improve.

**Mandatory fixes before this ships** (defects found in the fine-tooth audit — do not ship with these):
- P0-1: Rosette motifs are painted on the WRONG squares — the board contradicts its own rules engine. In the draft, `CELL_ROSETTES = {'0-0','1-3','0-6','2-0','2-6'}` (visual) vs `ROSETTES = {4,8,14}` (rules: extra cast). Path-position 14 = cells `[0,7]`/`[2,7]` (final square before bearing off), but the rosette SVG is drawn on path-position 13 = `[0,6]`/`[2,6]`. Positions 13 show a rosette but grant no extra cast; positions 14 grant it but show none. Per Finkel (rosettes at 4/8/14) and BM 120834, the home-arm rosette belongs on the end square. Fix: `CELL_ROSETTES` → `{'0-0','1-3','0-7','2-0','2-7'}` (verify against YOUR repo implementation — the draft's exact identifiers may differ). Acceptance: every rosette-motif square grants an extra cast; no extra cast on non-motif squares; aria-labels agree.
- P0-2: Undo after the AI's move deadlocks the game. In the draft, `movePiece()` sets `this._lastCommand = command` unconditionally, including AI moves; undo then clears all timers (including the AI's scheduled turns) and reverses the AI's move → soft-lock (roll disabled, `tryMove` blocked, undo disabled). Fix (minimal): undo only for the human's most recent move, only until the AI acts — e.g. `_lastCommand = isAI ? null : command`. Acceptance: after the AI completes any move, Undo is disabled; undo during the pre-AI window works and leaves consistent state; no undo/roll/restart sequence strands the game.
- P1-1: Style namespace leakage — the draft injects `<style>` into the light DOM with generic classes (`.board`, `.cell`, `.piece`, `.modal`) plus global `@keyframes`. Scope everything to this exhibit (prefix selectors, rename keyframes, or shadow DOM). Acceptance: embedding on a page that defines `.board`/`.modal` changes neither host nor exhibit.
- P1-2: Nested interactive elements — piece `<button>`s inside cell `<button>`s. Invalid HTML; broken keyboard/screen-reader behavior. Restructure so there is no interactive nesting, and a full keyboard playthrough works.

**Preserve (do not regress):** the rules engine (binomial dice 1/16·4/16·6/16·4/16·1/16, exact bear-off, rosette-8 sanctuary, no-legal-move auto-pass, rapid-click guards, clean restart mid-AI-turn); the exemplary scholarship labeling (board dated 2600–2400 BCE Woolley, separately from the 177 BCE tablet; Finkel credited; "route and fine points are scholarly reconstruction"); 8-petal rosette/eye/dot motifs in BM vocabulary; `prefers-reduced-motion` honored; zero external requests; the verified working `destroy()` teardown (wire it to the archive shell's unmount).

**Elevation pass (this is where you beat the draft):** procedural material pass — lapis with pyrite/calcite flecks, shell nacre, cedar grain (canvas-generated data-URI textures); true path-travel piece animation with staggered dice settle (ease `cubic-bezier(.22,.78,.26,1)`); map all 20 squares to the attested 5/5/5/5 inlay inventory; tetrahedral dice with real 3D presence showing the two marked corners.

**Integration:** place it as the Egyptian-play living-room exhibit per the attached museum-wing-design.md. Wire teardown into the archive shell's component lifecycle (deterministic mount/unmount, mount/unmount residue test clean). Mobile: DPR capped at 1.0, playable and legible at 390px.

**Staging, not deploying:** commit your work to the protected staging directory outside `docs/` (the PR #58 sandbox route) — never to a deployed path. Nothing goes live without Carter's word.

**Report back:** (1) what you changed vs the draft, (2) any place you knowingly diverged from the defect list and why, (3) your honest token/time cost for this one exhibit — this number sets the budget for the other nine.

---

Attach to the paste:
1. `workspace/your_files/the-royal-game-of-ur/the-royal-game-of-ur.html` — the Muse-side draft (starting point)
2. `workspace/your_files/claude-integration/museum-wing-design.md` — placement spec
3. `workspace/build-standards/modular-framework-standard.md` + `workspace/build-standards/artistry-standard.md` — the ratified standards
