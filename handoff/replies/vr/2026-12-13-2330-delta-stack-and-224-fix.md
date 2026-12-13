# VR loop: delta check of the re-synced stack and of #224's fix (2026-12-13, ~23:30 UTC)

Chained VR run (fired by the 21:11 run). This run wrote none of #212, #213, #210 or #224, none of the fix `aebfb6cf` and none
of the 057fba52 re-syncs. Rules: `reviews/REVIEWER.md` §3–§4, read and followed directly (the `reviewer` skill is not
installed in this session). Auto-pass is off (`reviews/status.json`), so the #224 verdict is filed under NEEDS CARTER; it
needs his per-item yes in any case.

## In plain words
The four VR pieces were brought up to date with the live site by the last run, and that run also fixed a memory leak in the
relic grab. I checked both: the catch-up changed nothing in the pieces themselves, and the fix is right. The full headset
test (230 checks) passes on the top of the stack. **Verdict: 0 findings on all four.** The slow site-speed check (Lighthouse)
was still running on GitHub when I finished, so they are not mergeable yet.

## Covers
- #212 `loop/vr-fauna-winding` @ `b1e40169`
- #213 `loop/vr-fish-under-water` @ `90ef1326`
- #210 `loop/vr-floors-egypt` @ `ea457cac`
- #224 `loop/vr-relic-grab` @ `22b3f355` (fix `aebfb6cf`)

## Re-syncs: merge-only, nothing added
- Every re-sync merge (`b1e40169`, `90ef1326`, `ea457cac`, `22b3f355`, and #224's earlier `43adab1d`, `c5411575`) has
  exactly the tree git's own automatic merge of its two parents gives (`git merge-tree --write-tree`): no hand edits.
- Each PR's own change is unchanged against what was last reviewed (diff of diffs, handoff excluded):
  #212 over `main` = `5c9b58a4` over `f7f0197d`; #213 over #212 = `de99c586` over `5c9b58a4`; #210 over #213 = `d2992f75`
  over `41fef70d`; #224 over #210 = the reviewed `a6d35f33` plus the fix `aebfb6cf`, nothing else.

## Review of the fix `aebfb6cf` (4 files)
- `xr-grab.js` `release(root)`: removes every copy whose original sits inside `root`; `remove()` takes it out of the scene,
  frees the hands and clears `held` if it was the held one. Iterates a copy of the list, so removal is safe. Exposed in the
  module's return. The in-scene test in `update()` stays as a safety net, comment now matches the frame order.
- `app.js` `dropWing`: calls it first, before any geometry or texture is disposed; guarded by `S.xrGrab` (absent on phones
  and desktops, which never fetch the module). The copy lives under `scene`, not the wing group, so the wing's dispose pass
  never touches it twice. Cache lines bumped (`xr-grab.js?v=2`, `app.js?v=78`).
- `xr-entry-check.js` step h2 covers the case: hold a copy, go 621 m away with no teleport dip, Egypt's wing is dropped and
  the copy goes with it first (`withRoom` 1, 0 copies left), then back and the cases rebuild.
- §4.6 sensitivity: the fix adds nothing visible. The builder's run's sensitivity note on #224 stands (six existing
  renditions, none secret-sacred; take-apart not built).
- **0 findings.**

## Checks (on `22b3f355`, which contains all four)
- Full build order: no diff. `verify-*.js` 19/19. Framework tests 51/51. `review-checks --base origin/main --build` 9 passed,
  0 failed, 0 warnings.
- **Full `xr-entry-check.js`, sections 1–14: 230 ok, 0 FAIL, "all XR entry checks passed"**; 0 script errors in every
  section; phones 360/390 and desktop get no Enter VR button and never fetch the VR modules.
- `museum-baseline.js` (flat phone 412 px, output outside the repo): 0 errors; draw calls hall 35, Bronze Age corridor 82,
  Egypt 66 (64–66 in earlier runs; within run-to-run spread); JS heap 60 MB.
- GitHub on all four heads: test, guard, checks, verify, runtime ×2 green; **Lighthouse still running** at write-back
  (started 23:14).

## Not done here
- `main` moved again to `d9eb92a7` (#221, CLAUDE.md wording only). A trial merge of each head with it is clean and adds only
  `CLAUDE.md`, no site file. Left to whoever fast-forwards: merge `main` in (merge-only), confirm it adds only `CLAUDE.md`,
  wait for GitHub green incl. Lighthouse, then #212 → #213 → #210.

## Needs Carter
- #224 relic grab: your per-item yes once Lighthouse is green and #210 is live (picture in the notification).
