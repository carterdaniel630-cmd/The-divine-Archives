# Build loop run 2026-12-07 00:15 → ~00:55 UTC — PR #212 (see-through animals): independent review

**Verdict: 1 open finding (minor, outside the fix). Not mergeable until it is dropped; then needs Carter's per-item yes (VR).**
Reviewed `origin/main...loop/vr-fauna-winding` at **`73d4156f`** against `reviews/REVIEWER.md` §3–§4. This run wrote none
of #212 (author: VR loop ..TootF7) and has no part in any VR branch.

## What the PR does
- `docs/museum/fauna.js` `body()`: the two triangles of every lathed quad are now wound the other way round —
  `(a, b, a+1)(b, b+1, a+1)` → `(a, a+1, b)(b, a+1, b+1)`, i.e. each triangle exactly reversed, nothing else changed.
  Front faces and the computed normals now point outward, so the land animals' front-side material no longer culls the
  near half of torsos, heads and bills. The fish, flies and bugs use double-sided materials; for them the only change
  is that lighting now uses outward normals (was inverted), which is a correction too.
- Cache keys: `fauna.js?v=8→9` in `app.js`, `app.js?v=66→67` in `museum.html`.
- New `tools/verify-fauna-winding.js`: runs `body()`'s own source with the site's three.js; checks every triangle and
  vertex normal faces away from the axis (fish torso, cat torso, bill, insect profiles) and that the 12 written-out
  profiles run front to back. Picked up by `verify.yml` (it runs every `tools/verify-*.js`).

## Checked by this run (clean worktree on `73d4156f`)
- `verify-fauna-winding.js` on the branch: PASS. With `main`'s `fauna.js` put back: **FAIL, 8 problems** (every
  triangle and normal inward) — the check catches the bug it was written for.
- Full build order (stamp-dates → build-sky): no changes to committed output.
- Every `tools/verify-*.js`: 19/19 pass. `node --test framework/test/*.test.js`: 51/51.
- `review-checks.js --base origin/main --build`: 9 passed, 0 failed, 0 warnings.
- `ground-check.js` (the author could not finish it): **all ground checks passed**, 58 ok lines incl. phones 360 and 390
  px with 0 script errors. The process then did not exit (killed at the time limit after printing its result).
- `xr-entry-check.js`: sections 1–10 all ok (140 ok lines, 0 failures, 0 script errors on phone 360/390 and desktop);
  headless Chromium then closed the page before sections 11–12 (same environment crash the author hit). #212 touches
  only animal geometry, not the headset entry.
- `museum-baseline.js` (phone 412 px, written to scratch, not the repo): 0 script errors; draw calls hall 40,
  Bronze Age corridor 84, Egypt 65 (author's figures 40/84/66); bytes at ready 2,312,063 — unchanged.
- GitHub on `73d4156f`: 9/9 completed, all success, Lighthouse included.

## Finding (open)
1. **Stray `baseline.json` at the repo root** — the default output file of `tools/museum-baseline.js`, committed by
   accident; it is a measurement from one session, not part of the fix, and nothing reads it. It should be dropped from
   the PR before merge (the VR loop's own 00:15 reply already asks for this). Dropping it is the author's change.

## Also needed before merge
- `loop/vr-fauna-winding` sits on `7c9d01c9`; `main` is now `fccf4f77` (#206, chapter pages only, no shared files),
  so a merge-only re-sync is needed for a fast-forward, then a delta check by a session other than the re-syncer.
- #213 (fish in the water) bumps the same cache keys (68/10); whichever merges second keeps the higher numbers.
- Carter's per-item yes (VR change).

## Saved
Filed on `review-log`: `reviews/loop/2026-12-07-pr212-73d4156f-review.md`, index
`reviews/2026-12-07-loop-vr-fauna-winding-212.md`, one line in `reviews/runs.md`.
