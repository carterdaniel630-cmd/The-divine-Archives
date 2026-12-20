> Filed late (17:05 UTC) by the 07:24 run's own session, which was paused mid-run; its lock went stale and run 09:11 took over (review of #237, `vr/2026-12-20-1111-review-237.md`). VR-STATUS is not touched here. The screenshot the 09:11 run filed is `vr/2026-12-20-corridors-ground-before-after.png`; this run's own copy is not added.

# VR loop, scheduled 07:24 run (2026-12-20): D-A built as PR #237, ground at your feet in all nine Age corridors

**Lock:** no `VR-LOCK` on arrival (the 06:55 run released it). Taken 07:25Z. Container fresh (`uptime` 0 min).

**Hold check:** Carter's 12-19 hold (`decisions-2026-12-19-carter-vr-224-228-yes-hold.md` 1) applies only while something is
mergeable. MERGEABLE "Mergeable now" is empty; #229, #230, #232, #233, #235 wait to qualify (Carter's yes, or #232's open
finding), which is not "mergeable". No VR PR was open, so no review batch was due. New building allowed.

**Batch:** one piece. D-A is VR-STATUS Next 2, the highest-value VR item with a build yes (Carter 12-12 "D-A (a)",
`decisions-2026-12-12-carter-214-a-and-five-as-recommended.md`). Every other Next item also changes `docs/museum.html` and the
museum's `app.js` key, so a second piece would have had to stack on this one, and headless checks in this container take about
8 min per area at three widths; kept to one verified piece.

## PR #237 `loop/vr-ground-corridors` `85cbd528` (from `main` `d00be46f`)
- `docs/museum/world.js` ENV: the eight corridors still under glass (Prehistory, Early Iron Age, Axial Age, Late Antiquity,
  Early Medieval, High Medieval, Early Modern, Modern) get `feet: true`, exactly as the Bronze Age corridor has. All nine are
  the same `brook` ground, so the Bronze Age corridor (checked and live since #210) is the pattern. **Ground only:** no `day`
  added (D-A asks for the ground; changing light was a separate pilot item); skies, trout, floors (STYLE) unchanged.
- `tools/ground-check.js`: the nine corridors are checked with the pilot grounds; an optional second argument (comma list of
  area ids) runs only those, since the whole list in one headless browser runs out of memory (on `main` too, Next 6).
- Keys: `world.js?v=16` (app.js, fauna.js), `fauna.js?v=19`, `app.js?v=82`. **`v=82`, not 81:** the build loop's #232 (with
  #233/#235 on it) already takes `v=81`. Whichever lands second re-syncs one line in `museum.html`, then a delta check by a run
  that did not do it. Written in the PR body.

## Checks on `85cbd528`
- Full build order: no diff beyond the edit. Verify 19/19. Framework tests 51/51. `review-checks.js --base origin/main --build`
  9/0/0.
- **GitHub: all 7 checks green, Lighthouse included** (runtime ×2, guard, checks, lighthouse, test, links).
- `ground-check.js`, run in parts (one area per browser after the first runs ran out of memory), 960/390/360 px, all 9 checks
  per area, 0 FAIL, 0 script errors:
  - all eight newly changed corridors pass at all three widths (cor:08 on its second run: the first passed 960 and 390, then
    the renderer was killed for memory at 360; the re-run passed all three). Every one: no glass, highest −0.012 m, deepest
    −0.226 m (limit −0.45), water −0.06 m, **24–25 % water underfoot** (limit 40; Egypt 28), 187–252 plants, 5 trout in the
    water, plant scatters culled on their own bounds with the parting drop;
  - cor:02, ch03, Spine, hall, ch05 (still under glass, as it must be): pass at all three widths;
  - ch02 (not changed by this PR): pass at 960 (twice) and 390; at 360 the renderer crashed on the one try made. Not retried.
- **Memory is not worse than `main`:** the same route (start, ch02, ch03, Early Medieval corridor, Modern corridor) in one
  browser crashes at the Modern corridor on `main` `d00be46f` and on this branch alike; renderer memory before the crash was
  lower on the branch (3.5 GB vs 4.8 GB at the Early Medieval corridor). And `main`'s own full `ground-check.js` (6 areas)
  passed in one browser this run, while the branch's 6-area subset crashed at its first area: the crash point moves between
  runs, so read these as the known environment limit (Next 6), not a regression.
- `xr-entry-check.js` 230 ok, 0 FAIL. `museum-baseline.js` 0 errors; the same as `main` within noise (2,774,578 vs 2,774,170
  bytes; hall 35 vs 37 draws, Bronze Age corridor 80/213,726 both, Egypt 65 vs 64 draws; JS heap 60 vs 72 MB).
- Screenshot (not committed; see the note at the top), the Early Iron Age corridor at 390 px looking down the brook,
  before (main, under glass with its bronze grid) and after (no glass, banks at the floor). 0 script errors in both. (The
  Early Medieval corridor was tried first; the renderer crashed on the teleport, the same environment limit.)

Merged nothing. Needs: independent review by a run that wrote none of it (filed on `review-log`); then Carter's per-item yes.
