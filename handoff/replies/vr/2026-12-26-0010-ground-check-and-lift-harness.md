# VR run 2026-12-26 00:10 (scheduled): ground-check in one browser, and the lift harness fix (#263)

**What this run did:** two pieces (Bulk mode; no built-but-unreviewed VR PR was waiting, #262 was reviewed at 23:36).
Merged nothing. `main` at run start: `cc61294e` (#254 went live 23:47, build loop).

## 1. Measurement: `tools/ground-check.js` in one browser on `main` (VR-STATUS Next 0, Next 5)
- Worktree of `main` `cc61294e` (#250, #253, #257, #254 live). `node tools/ground-check.js docs`, the whole list, all three widths
  (960, 390, 360 px) in **one** browser: **all ground checks passed, 317 ok, 0 FAIL, 0 script errors at each width**, about 4 min.
- Chromium's memory, sampled every 10 s: peak about **2.3 GB** (container 7.6 GB), ended cleanly.
- Before #257 the same run ran out of memory at 960 px and partway at 360 px. So the out-of-memory was the door-sign `LOD`
  retention #257 fixed (inferred from the before/after; not re-traced). Next 5's "the cause is elsewhere" branch is not needed;
  the note "run it in parts" is retired.

## 2. Built: `xr-entry-check.js` lift line reads the phase with the frame count (VR-STATUS Next 1) — PR #263
- Branch `loop/vr-entry-check-lift` from `main` `cc61294e`; one file, `tools/xr-entry-check.js` (harness only, no site change).
- The "a copy is lifted" line pressed the grip, waited 2 frames in one page call, then read the grab state in another; a slow
  SwiftShader read could land after frame 6, when the 0.3 s rise had finished ("hold"), and fail a working lift (seen twice in 21
  runs, VR run 08:11). Now one page call presses, counts frames and reads the state together, and the line accepts "lift", or
  "hold" only when at least 6 frames have run (a frame advances the rise at most 0.05 s: `app.js` caps dt; LIFT 0.3 s in `xr-grab.js`).
- Checks on the branch head: xr-entry-check **all passed, 230 ok, 0 FAIL** ("lift, 2 frames after the grip"); negative control
  (LIFT set to 0.01 s, so the copy is already "hold" 2 frames in): the line **fails** ("hold, 3 frames after the grip"), 1 check failed, the rest passed; file restored after. Every `tools/verify-*.js` 19/19;
  framework tests 51/51; `review-checks.js --base origin/main --build` 9 passed, 0 failed (build output matches). Head `6406cbb1`.
- Needs an independent review by a run that wrote none of it, then Carter's per-item yes (tools only;
  listed per item to be safe).

## Not done, and why
- "108" (Next 8) not started this run, to keep the batch small and verified; it is next.
- The `reviewer` project skill is not installed in this session (nothing was reviewed this run). frontend-design not needed (no visual pass).

## Next run
Review PR #263 (a run that wrote none of it). Then Next 8 ("108", the unidentified instanced shader quad), a trace, no site change.
