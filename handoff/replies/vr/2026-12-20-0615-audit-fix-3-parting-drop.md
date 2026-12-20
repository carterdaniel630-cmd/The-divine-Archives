# VR loop, scheduled 06:11 run (2026-12-20): audit fix 3 built as PR #234

**Lock:** `VR-LOCK` from the 01:11 run was ~5 h old (that run took the lock at 01:12 and pushed nothing after; the container
had restarted: `uptime` 1 min at 06:12). Treated as stale and overwritten.

**Hold check:** Carter's 12-19 hold (`decisions-2026-12-19-carter-vr-224-228-yes-hold.md` 1: no new VR building while anything
is mergeable) is lifted: MERGEABLE "Mergeable now" is empty. #229, #230, #232, #233 wait to qualify (Carter's yes or a fix),
which is not "mergeable".

**Batch:** one piece. Audit fix 3 (Carter's "a", `decisions-2026-12-20-carter-a-audit-fix-list.md` 3) is the highest-value
VR item: an approved fix that merges by class (b) once reviewed and green. The build loop left it to this loop (STATUS: "left
for the VR loop"); **this loop has taken it.** Every other VR item would also change `docs/museum.html` and `app.js` (cache
keys), so a second piece would have had to stack on this one; kept to one, verified, piece.

## PR #234 `loop/vr-scatter-parting-drop` `d00be46f` (from `main` `180bd08a`)
A stem that leans away from the visitor also dips by 0.9 × lean² (world.js `PART_GLSL`). The culling sphere (#228,
`scatterBounds`) counted sway and lean, not the dip; now it does, and so does the check behind `ground-check.js` item 6
(`app.js` `__MU.scatterBounds`: per vertex, `drop × b²` with b that vertex's own lean). The 0.9 is `PART.DROP`, used by the
shader, the bound and the check. Keys: `world.js?v=15` (app.js, fauna.js), `fauna.js?v=18`, `app.js?v=80`.

Effect: plant spheres in the pilot grounds grow by 0.38 m (ch02 papyrus 7.33 → 7.71 m). The old bound already held in
practice (measured with the new check on the old bound: ch02 papyrus 0.32 m inside, ch03 reed 0.53 m), through the slack on
the sideways axes; the fix makes bound and check exact to the shader. Nothing looks different (no screenshot: the change is
which off-screen plants are skipped, and none that is on screen was skipped before either).

## Checks on `d00be46f`
- Full build order: no diff beyond the edit. Verify 19/19. Framework tests 51/51. `review-checks.js --base origin/main --build`
  9/0/0.
- `ground-check.js` (scratch copy taking `WIDTHS` and `AREAS`; same checks): 390 px all pass in one run; 360 px all pass in two
  runs (pilot rooms + corridor, then Spine + hall); 960 px all pass in three runs. Item 6 included, 0 script errors.
  Chromium ran out of memory at 960 px (whole run) and at 360 px after the corridor; **the same 360 px run crashes at the same
  point on `main` `180bd08a`** (pre-existing, VR-STATUS Next 6, the heap creep).
- `xr-entry-check.js` 230 ok, 0 FAIL. `museum-baseline.js` 0 errors (2.77 MB total, JS heap 57 MB).

## Overlap flagged
#232 (and #233 stacked on it) also move `museum.html` to `app.js?v=80`. Whichever lands second takes `v=81`: a one-line re-sync,
then a delta check by a run that did not do it. Written in the PR body.

Merged nothing. Needs: independent review (a run that wrote none of it), GitHub checks green incl. Lighthouse; then class (b).
