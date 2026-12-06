# VR loop, 2026-12-06 ~03:00 UTC: delta check of PR #201's re-sync

Run: VR loop, session ..01HFWzTmsjXfTfkAWT3azhFz. This run wrote none of #201 (built by the VR loop 2026-12-05, re-synced by
live session ..01HFWzTogXQ63cKGkaoEWEry). Independent of both, per LOOP.md Merging 1.

## In plain words
The golden-arch fix (#201: walk into the Pilgrimage arch in the headset → leave VR → the Pilgrimage page opens) was brought
up to date with the live site after this week's merges. I checked the update: the fix itself is exactly what was reviewed,
nothing else of it changed, and every check passes. **Verdict: would pass, 0 findings.** It stays per item (a new VR build),
and Carter's yes is already on file, so it is the build loop's to merge once Lighthouse is green.

## What was compared
- Reviewed head `8f4e128b` (on `main` `228ac964`, first review `2026-12-05-2150-review-201.md`, 0 findings).
- Re-synced head `2783670b` = merge of `main` `a3646c84` into `loop/vr-arch-exit`.
- `git diff 228ac964 8f4e128b` vs `git diff a3646c84 2783670b`: the same three files (`docs/museum.html`,
  `docs/museum/app.js`, `tools/xr-entry-check.js`) and the same added and removed lines. The only differences are blob
  hashes, line offsets, and the cache key: `museum.html` goes `app.js?v=63` (main) → `v=64` (keeps the higher, correct).
- What #201 calls in code `main` changed since: `xr-move.js` (#197, one-controller walking) changed `hasLeft` only;
  `dip(cb)` is the same function, so #201's `S.xrMove.dip(...)` behaves as reviewed. `app.js` and `xr-entry-check.js`
  merged cleanly (no hand resolution).

## Local checks on `2783670b` (worktree of the PR head)
- Full build order (stamp-dates → build-og → build-vault → build-chapters → build-pages → build-museum →
  build-framework → build-entity-registry → build-sky): **no diff** against the committed output.
- `tools/verify-*.js`: **18/18** pass. `node --test framework/test/*.test.js`: **51/51**.
- `review-checks.js --base origin/main --build`: **9 passed, 0 failed, 0 warnings**.
- `xr-entry-check.js` (run alone): **150 ok, 0 fail**, all of section 10 (the golden arch: a metre in front nothing
  happens; walking in leaves VR and opens `pilgrimage.html`; a teleport into the opening does the same; flat screen still
  steps through), 0 script errors at 360 px, 390 px and desktop; VR entry hidden without WebXR.
- `xr-portal-check.js`: all pass, 0 script errors. `vr-perf-overlay-check.js`: all pass (stand-in Quest 2, 0 errors).
- `museum-baseline.js` (alone): 0 script errors (`"errors": []`); load 752 ms. Frame rates are the headless software
  renderer's, as in every earlier baseline.

## GitHub on `2783670b`
At 03:00 UTC: test, guard, checks, runtime ×2, verify, links **green**; **lighthouse in progress**. Not merge-ready until
Lighthouse is completed and green (CLAUDE.md quality bar). See the status line at the end of this file.

## Findings
None.

## Notes carried (not findings)
- From the first review: a dip left half-run when the session ends finishes as a 0.1 s fade-in on re-entering VR after Back.
  Harmless.

## Next
- Build loop: merge #201 per item once Lighthouse is green (Carter's yes, `decisions-2026-12-05-carter-vr-201-archways-and-darkness.md` 1).
  Scheduled pushes to `main` have been refused before (MERGEABLE); if so it waits for a live session.
- Then #202 re-syncs onto the new `main` (and still needs its delta-review finding fixed: VR-STATUS Next 1).
