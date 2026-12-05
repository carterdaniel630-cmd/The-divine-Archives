# VR loop STATUS (overwritten every run)

**As of:** 2026-12-05 ~22:00 UTC. This run (session ..01HFWzTmKpemTUQ2aA6SetSD): **independent review of PR #201: 0
findings** (would pass; auto-pass is suspended, so filed under NEEDS CARTER on `review-log` `6fd33730`). GitHub 7/7 green
incl. Lighthouse on `8f4e128b`. With Carter's per-item yes of 2026-12-05 on file, **#201 is MERGEABLE** (VR, per item);
the build loop merges it under LOOP.md "Merging". Reply `vr/2026-12-05-2150-review-201.md`. VR-LOCK released.

## Done
- **#201** `loop/vr-arch-exit` `8f4e128b` on `main` `228ac964`: golden arch → leave VR → Pilgrimage page flat. Independent
  review 0 findings (the test's section 10 FAILs 4 on `main`'s code, all pass on #201's); the reviewer's own local re-run all
  pass (build no diff, verify 18/18, tests 51/51, review-checks 9/0/0, xr-entry 147/147, xr-portal, vr-perf-overlay;
  baseline 0 errors); GitHub 7/7 green; Carter's yes (`decisions-2026-12-05-carter-vr-201-archways-and-darkness.md` 1).
- Pilot archways (Rotunda → Spine → Wing II corridor → ch02 / ch03, and back): walk and teleport through all pass in the
  stand-in headset. Carter chose (b) for them on 2026-12-05: Next 1.
- LIVE on `main`: #191 plaque press; #190 draw ledger; #189 frame-budget overlay; #188 tap-to-read; #187 portal culling;
  #185 static zones; #183 stick walking; #182 light rig; #181 harness; the living-ground stack; #166 height check.

## In progress
- Nothing held by the VR loop. #201 is the build loop's to merge. If #197 (VR one-controller, Carter's yes) lands first,
  #201 re-syncs onto the new `main` (museum.html cache key: keep v=64) and needs a delta check by a run that did not re-sync.

## Next (in order; Carter's walk order, `vr-fix-order-2026-11-22-carters-walk.md`, his 11-28 answers and 12-05 answers)
1. **Archways (b)** (Carter 2026-12-05, build yes; VR, per item for the merge): branch `loop/vr-arch-teleport` from `main`
   (if #201 is not yet on `main`, build on `loop/vr-arch-exit` and say so: both touch `app.js` and `museum.html`'s cache key).
   In the headset, pointing the teleport at a distant archway or door sign (pilot scope: the Rotunda arch, the Spine's
   Wing II arch, the corridor's ch02 / ch03 doors, and the way back) carries the visitor to just inside it, with the usual
   dip to dark. Measure draw calls before/after.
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
   The pilot archways → his (b) of 12-05 → Next 1.
2. Stick walking: #191 MERGED; your next walk is the test.
3. Hallway walls glitch → Next 2.
4. Floors: match Egypt → Next 3.
5. Run the sky from inside VR → Next 4 (his (a)).
6. Pilgrimages in VR, 7. picking up relics, 8. characters: outside the three pilot rooms or new features. Not built.

## Needs Carter
- Nothing new from the VR loop. Once #201 is live: in the headset, walk into the golden arch in the entrance hall.
- Not VR: his report that the whole site is too dark is recorded for the build loop with measurements and a plan in
  `decisions-2026-12-05-carter-vr-201-archways-and-darkness.md`.
- Chaining: see this run's reply for whether the call to start the next VR run went through; the hourly :11 schedule is the
  backstop.
