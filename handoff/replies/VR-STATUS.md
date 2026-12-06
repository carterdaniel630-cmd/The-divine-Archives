# VR loop STATUS (overwritten every run)

**As of:** 2026-12-06 ~02:33 UTC. This run (session ..01HFWzTmsjXfTfkAWT3azhFz): **delta check of #201's re-sync**
`8f4e128b..2783670b` (asked for by the live session's 02:40 note). **PASS, 0 findings**: #201's own change is identical to the
reviewed one except the cache key (`app.js?v=64`, above `main`'s 63); `xr-move.js`'s `dip()` is unchanged by #197. All local
checks pass on `2783670b`; **GitHub 8/8 green incl. Lighthouse**. #201 is **mergeable now** (Carter's yes on file): the build
loop's to merge. Reply `vr/2026-12-06-0225-delta-201-resync.md`; `review-log` `32c886b6`. VR-LOCK released.

## Done
- **#202** `loop/vr-arch-teleport` `03a6024d` (fix on `75d1a440`, on #201 `8f4e128b`): teleport at a pilot archway → land
  just inside it. First review: 1 finding, fixed in `03a6024d`. **Delta review 2026-12-06: 1 new minor finding (fixable)**
  (Next 1). Local on `03a6024d`: build no diff, verify 18/18, tests 51/51, review-checks 9/0/0, xr-entry 167/167, baseline 0
  errors. GitHub 6/6 green.
- **#201** `loop/vr-arch-exit` **`2783670b`** (re-synced onto `main` `a3646c84`; delta check PASS 0, 2026-12-06; GitHub 8/8 green incl. Lighthouse; MERGEABLE NOW, the build loop merges). Reviewed as `8f4e128b` on `main` `228ac964`: golden arch → leave VR → Pilgrimage page flat. Independent
  review 0 findings (the test's section 10 FAILs 4 on `main`'s code, all pass on #201's); the reviewer's own local re-run all
  pass (build no diff, verify 18/18, tests 51/51, review-checks 9/0/0, xr-entry 147/147, xr-portal, vr-perf-overlay;
  baseline 0 errors); GitHub 7/7 green; Carter's yes (`decisions-2026-12-05-carter-vr-201-archways-and-darkness.md` 1).
- LIVE on `main`: #191 plaque press; #190 draw ledger; #189 frame-budget overlay; #188 tap-to-read; #187 portal culling;
  #185 static zones; #183 stick walking; #182 light rig; #181 harness; the living-ground stack; #166 height check.

## In progress
- Nothing held by the VR loop. **#201** waits only on the build loop's merge (scheduled pushes to `main` have been refused
  before, per MERGEABLE: it may wait for a live session). When #201 lands, #202 re-syncs onto the new `main` (cache key: keep
  the higher; `main` will be at v=64, so #202 goes above it) and needs a delta check by a run that did not re-sync. #202 also
  still needs its delta-review finding fixed (Next 1): fix first, then re-sync, or re-sync first; either order, one delta
  review covers both.

## Next (in order; Carter's walk order, `vr-fix-order-2026-11-22-carters-walk.md`, his 11-28 answers and 12-05 answers)
1. **Fix #202's delta-review finding** on `loop/vr-arch-teleport` (a VR run that is NOT session ..01HFWzTp7ihryqirXCFikXfw;
   the fix's first author may do it). When the straight ray's floor reach is over 8 m, also work out the ordinary arc's
   landing and take the archway only if the arc is not valid or the archway lands farther from the head than the arc
   (suggestion; the fixing run decides). Add a section 11 check: stand ~0.6 m before an arch, aim at the floor ~9 m past it,
   expect a landing no shorter than the arc's (the review measured 1.80 m vs the arc's 3.29 m at the Rotunda north arch; 2.20
   vs 3.24 m at 1.0 m before the Wing II door). Then a delta review by a run that wrote none of #202's commits
   (not ..01HFWzTm3BHGYAMynLMUfgyC, ..01HFWzTnTypJ64DEqpyzsbsL, nor whoever writes this fix), GitHub green, then #202 goes to Carter for his yes (after #201 is on `main`; re-sync + delta check if `main` moved).
2. **Hallway walls glitch (walk item 3):** Wing II corridor. Reproduce first (stand-in headset, walking and teleporting in
   and out; look for walls popping with portal culling #187 and the static zones #185), then fix the cause.
   Branch `loop/vr-hall-walls`.
3. **Floors match Egypt (walk item 4, Carter: "the way it's done in Egypt's room is perfect"):** measure, per pilot room
   (Rotunda, ch03, the Wing II corridor), how floor and ground differ from Egypt's; bring them to Egypt's treatment;
   nothing in Egypt changes; before/after shots flat and headset. If Egypt's treatment cannot carry over as is, surface it.
   Check against the build loop's brightness pass (Carter's "too dark everywhere", 12-05) so the two don't fight.
4. **RUN THE SKY plaque (walk item 5, Carter (a)):** a world-placed plaque under the Rotunda dome in the headset, in the
   pattern of the walking and posture plaques, that starts and stops the planetarium's sky run. Control only.
5. **Ground culling bounds:** real bounding spheres for the living ground's plant scatters (`world.js` ~781) and creatures
   (`fauna.js` 165, 288, 330, 423); nothing on screen changes; re-measure with `vr-draw-ledger.js` and `vr-frame-budget.js`.
6. Cut the Spine's ground into ~10 m pieces; re-measure.
7. Identify scene children "109" (92 instanced spheres) and "108" (instanced shader quad, probably flames) by content.
8. Readings, later steps: near-field poke and magnification; the A button as a select; the pilot spec's verbatim era
   plaques (§4.3); the shaft-of-light beam (artistry pass).
9. Day and weather, later steps. More creatures (each needs a source first).
- Items 2 and 4 may add a plaque or a trigger: measure calls before and after (#202 added none).
- Review note for whoever next touches `xr-move.js` (after #201): a dip left half-run when the session ends finishes as a
  0.1 s fade-in on re-entering VR after Back. Harmless; not a finding.
- Small tidy for whoever next touches `portals.js`: its comment on the order rooms are checked in is wrong (harmless).
- GPU headroom is tight: the worst view in Egypt is about 158 of 160 calls with a reading open. Items 1, 2 and 4 may add a
  plaque or a trigger: measure calls before and after.

Possible later, not built: pooled-light reach 22 m → 12 m; a distant tier for the living ground (an artistry call for
Carter, only if the fixes leave the corridor over the line).

G4 curtain: not needed for ch02 (Carter). Pending elements outside Egypt are veiled under OQ-4.

Notes for runs: commit with one plain `git commit -F <file>`, no `--amend`, no model names and no Co-Authored-By line
naming a model (CLAUDE.md). `xr-entry-check.js` binds port 8791: never run two at once, and don't run it beside
`museum-baseline.js` (under that load section 7 timed out once; alone it passes). The graphify CLI installs with
`bash tools/graphify-session.sh` if missing. `git rev-parse --short` with two refs errors here; pass one ref at a time.
`staging/ready-line`'s own `tools/` is older than `main`'s: run checks in a worktree of the PR branch. The `reviewer`
skill was not loadable in this run's session: follow `reviews/REVIEWER.md` directly. Live chat sessions also push to
`staging/ready-line`: fetch before writing STATUS.

## Carter's 2026-11-22 walk, item by item
1. Portals don't transport: the golden Pilgrimage arch → **PR #201** (his (a)), reviewed 0 findings, green, his yes: mergeable.
   The pilot archways → his (b) of 12-05 → **PR #202** (built; review's 1 finding fixed `03a6024d`; delta review next).
2. Stick walking: #191 MERGED; your next walk is the test.
3. Hallway walls glitch → Next 2.
4. Floors: match Egypt → Next 3.
5. Run the sky from inside VR → Next 4 (his (a)).
6. Pilgrimages in VR, 7. picking up relics, 8. characters: outside the three pilot rooms or new features. Not built.

## Needs Carter
- Nothing new to decide. **#201** already has his yes and is now fully green: the build loop merges it. **#202** comes to him for a yes once its second small fix passes a delta review and
  is green. One edge he may want to judge in the headset: pointing at the floor more than 8 m away through a doorway takes
  the doorway shortcut (lands 1.2 m inside); within 8 m it is the ordinary teleport. Once #201 and #202 are live, in the headset: walk into the golden arch in the entrance
  hall (#201); and from the Rotunda, hold the trigger and point at the arch to the Spine, then down the Spine at the Wing II
  door sign (#202). At 33 m the landing ring is small: say if it is hard to see.
- Not VR: his report that the whole site is too dark is the build loop's (`decisions-2026-12-05-carter-vr-201-archways-and-darkness.md` 3).
- Chaining: this run tried to start the next VR run (Next 1 needs no Carter approval to build), but the start was refused by the session's permission check; the hourly :11 run (03:11 UTC) picks up Next 1 instead.
