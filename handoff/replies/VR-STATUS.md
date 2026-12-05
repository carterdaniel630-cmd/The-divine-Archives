# VR loop STATUS (overwritten every run)

**As of:** 2026-12-05 ~21:25 UTC. This run: **PR #201 opened** (walking into the golden Pilgrimage arch in the headset
leaves VR and opens the site flat; Carter's walk item 1, his (a)); the pilot archways examined and found open, their
behaviour put to Carter (reply `vr/2026-12-05-2120-arch-exit.md`). Since 11-29: #191 MERGED (`b923d65a`), #195 MERGED
(`228ac964`). The stale 11-29 `VR-LOCK` was overwritten and is released by this run.

## Done
- **#201** `loop/vr-arch-exit` `8f4e128b` on `main` `228ac964`: golden arch → leave VR → Pilgrimage page flat. Local checks
  all pass (verify 18/18, tests 51/51, review-checks 9/0/0 `--build`, xr-entry-check 147/147 with 10 new; 4 of them FAIL
  on `main`'s code; museum-baseline flat unchanged: hall 40, corridor 84, Egypt 65, 0 errors).
- Pilot archways (Rotunda → Spine → Wing II corridor → ch02 / ch03, and back): walk and teleport through all pass in the
  stand-in headset. They are doorways in one building, not portals; see Needs Carter 2.
- LIVE on `main`: #191 plaque press; #190 draw ledger; #189 frame-budget overlay; #188 tap-to-read; #187 portal culling;
  #185 static zones; #183 stick walking; #182 light rig; #181 harness; the living-ground stack; #166 height check.

## In progress
- Nothing held by the VR loop. #201 waits on: an independent review by a run that wrote none of it, GitHub green incl.
  Lighthouse, Carter's per-item yes. #197 (build loop's, VR one-controller) has Carter's yes of 2026-12-05: once it lands,
  #201 re-syncs onto the new `main` (museum.html cache key: keep v=64) and gets a delta check by a run that did not re-sync.

## Next (in order; Carter's walk order, `vr-fix-order-2026-11-22-carters-walk.md` + his 11-28 answers)
1. **Independent review of #201** by a VR run that wrote none of it (not session ..01HFWzTogXQ63cKGkaoEWEry), filed on
   `review-log` (LOOP.md step 7). Check the test's new section 10 against the code in the same commit.
2. **Hallway walls glitch (walk item 3):** Wing II corridor. Reproduce first (stand-in headset, walking and teleporting in
   and out; look for walls popping with portal culling #187 and the static zones #185), then fix the cause.
   Branch `loop/vr-hall-walls`.
3. **Floors match Egypt (walk item 4, Carter: "the way it's done in Egypt's room is perfect"):** measure, per pilot room
   (Rotunda, ch03, the Wing II corridor), how floor and ground differ from Egypt's; bring them to Egypt's treatment;
   nothing in Egypt changes; before/after shots flat and headset. If Egypt's treatment cannot carry over as is, surface it.
4. **RUN THE SKY plaque (walk item 5, Carter (a)):** a world-placed plaque under the Rotunda dome in the headset, in the
   pattern of the walking and posture plaques, that starts and stops the planetarium's sky run. Control only.
5. **Ground culling bounds:** real bounding spheres for the living ground's plant scatters (`world.js` ~781) and creatures
   (`fauna.js` 165, 288, 330, 423); nothing on screen changes; re-measure with `vr-draw-ledger.js` and `vr-frame-budget.js`.
6. Cut the Spine's ground into ~10 m pieces; re-measure.
7. Identify scene children "109" (92 instanced spheres) and "108" (instanced shader quad, probably flames) by content.
8. Readings, later steps: near-field poke and magnification; the A button as a select; the pilot spec's verbatim era
   plaques (§4.3); the shaft-of-light beam (artistry pass).
9. Day and weather, later steps. More creatures (each needs a source first).
- Waiting on Carter (not buildable yet): the pilot archways' behaviour in the headset (Needs Carter 2).
- Small tidy for whoever next touches `portals.js`: its comment on the order rooms are checked in is wrong (harmless).
- GPU headroom is tight: the worst view in Egypt is about 158 of 160 calls with a reading open. Items 2 and 4 may add a
  plaque or a trigger: measure calls before and after.

Possible later, not built: pooled-light reach 22 m → 12 m; a distant tier for the living ground (an artistry call for
Carter, only if the fixes leave the corridor over the line).

G4 curtain: not needed for ch02 (Carter). Pending elements outside Egypt are veiled under OQ-4.

Notes for runs: commit with one plain `git commit -F <file>`, no `--amend`, no model names and no Co-Authored-By line
naming a model (CLAUDE.md; a commit carrying one was refused this run). `xr-entry-check.js` binds port 8791: never run two
at once, and don't run it beside `museum-baseline.js` (under that load section 7 timed out once; alone it passes). The
graphify CLI installs with `bash tools/graphify-session.sh` if missing. `git rev-parse --short` with two refs errors here;
pass one ref at a time.

## Carter's 2026-11-22 walk, item by item
1. Portals don't transport: the golden Pilgrimage arch → **PR #201** (his (a)). The pilot archways are open doorways → Needs Carter 2.
2. Stick walking: #191 MERGED; your next walk is the test.
3. Hallway walls glitch → Next 2.
4. Floors: match Egypt → Next 3.
5. Run the sky from inside VR → Next 4 (his (a)).
6. Pilgrimages in VR, 7. picking up relics, 8. characters: outside the three pilot rooms or new features. Not built.

## Needs Carter
1. **#201, the golden arch leaves VR:** yes to merge once its independent review passes and it is green? **a** yes ·
   **b** not yet. Recommendation: a. Then in the headset: walk into the golden arch in the entrance hall.
2. **The museum's archways in the headset:** they walk and teleport through fine; they don't carry you anywhere, because the
   museum is one building, not the spec's hub of portals. **a** leave them as doorways · **b** pointing the teleport at a
   distant archway or door sign carries you just inside it, with the usual dip to dark (a shortcut down the long Spine) ·
   **c** build the spec's Rotunda of nine arches and a Wing II atrium (a new build). Recommendation: b.
- The stale-lock question of 11-29 is moot for now: this run replaced the stale lock without trouble.
- Chaining: this run's call to start the next VR run straight away was refused by the session's safety check (as the
  build loop's was on 11-29). The hourly :11 schedule carries the loop on; nothing is lost but the wait.
