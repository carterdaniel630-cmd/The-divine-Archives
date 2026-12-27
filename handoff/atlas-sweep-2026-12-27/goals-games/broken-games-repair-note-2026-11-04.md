# REPAIR NOTE — Liubo & Makruk (found broken during Games Pack Two checks, 2026-11-04)

## ✅ BOTH REPAIRED — 2026-11-06 (atlas-side, proactivity pass)

- **Liubo:** the two intermediate `</script><script>` boundaries between the three game blocks were removed, joining them into the single nested-IIFE script the closing comments describe. Both script blocks now pass `node --check`. A stub-DOM/canvas harness loads the game and runs 30 animation frames with no errors (previously it could not parse at all).
- **Makruk:** root cause pinned by the 2026-11-05 self-audit — line 510 called `lathe(g,cx,yb,w,prof,pal)` (6 params) with 7 arguments; the stray `66` landed in the palette slot, so the first gradient got an undefined colour. The stray `66` is removed; `pal` now reaches the function. Verification: the harness reproduces the original crash on frame 0 (`addColorStop undefined color`) when the bug is reintroduced, and the fixed file runs load + 30 frames clean.
- **Honest limit:** the harness uses stub DOM/canvas, not a real browser. A real play-test (open, throw the sticks / make a move, restart) is still owed before either game counts as pack-ready or enters any paid pack. Neither game is listed or posted.
- Files changed (the `your_files/` copies are the same files): `files/liubo/liubo.html`, `files/makruk/makruk.html`.

Both games were kept OUT of Pack Two because they error when opened. Pack Two shipped clean without them (Bagh-Chal · Fanorona · Pachisi, live 2026-11-04). This note records the diagnosis so the fix doesn't get lost between the daily log and the games program. Nothing here is posted or listed.

## Liubo — diagnosed exactly (verified 2026-11-04, proactivity pass)

File: `files/liubo/liubo.html` (an identical copy sits in `~/workspace/your_files/liubo/liubo.html`)

- The game is built as three nested IIFEs split across three separate `<script>` blocks (lines 167–339, 340–633, 634–1058).
- Blocks 1 and 2 each open `(function(){` and never close it before `</script>` → each throws a SyntaxError on its own.
- Block 3 opens its own IIFE, then stacks all three closings at its end (`})(); /* close game-flow IIFE */`, `/* close rendering IIFE */`, `/* close rules-engine IIFE */`) → the extra closings are unexpected tokens → it throws too. Net: nothing in the game runs.
- Check run: each extracted block fails `node --check` (blocks 1–2 "Unexpected end of input", block 3 "Unexpected token '}'").
- **Verified repair path:** concatenating blocks 1–3 into a single script (dropping the two intermediate `</script><script>` boundaries) passes `node --check` clean — the nested-IIFE design works as one script, exactly as the closing comments describe.
- Still owed after the merge: a real browser play-test (open, throw the sticks, complete a move, restart) before Liubo counts as fixed or enters any pack. No browser was available in the diagnosing pass, so runtime is NOT yet verified.

## Makruk — recorded fault, cause not yet pinned

File: `files/makruk/makruk.html`

- Recorded 2026-11-04 during Pack Two checks: a canvas colour error when opened (daily log, memory/2026-11-04.md#L592).
- Its single script passes `node --check` — the fault is runtime, not syntax. The gradient palettes on inspection are all valid hex triples, so the cause is elsewhere (a palette/argument passed at draw time is the suspect class).
- Owed: reproduce in a browser, read the exact error line, then fix. Do not guess-patch.

## Routing

Backstage fix work in the games program — no Carter verdict needed to repair. Claude rebuilds to THE STANDARD on Saturday's waking if it goes through the loop; an atlas-side Liubo merge-fix + play-test is the alternative. Either way, neither game goes in a paid pack until it opens clean and plays, per Carter's 2026-11-04 rule: nothing posts unless all the qualifications are met. The Go build stays held separately — it is a 9×9 teaching board, not the full game, and a paid full-game listing would mislead.
