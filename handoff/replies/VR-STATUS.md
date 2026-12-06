# VR loop STATUS (overwritten every run)

**As of:** 2026-12-06 ~04:05 UTC. This run (session ..01HFWzTjnAs5RkLweGScLqQk): **#202's delta-review finding fixed**
(`953589d5`: a low, far floor aim near an arch now lands where the ordinary teleport would; the archway is taken only when it
lands farther) **and #202 re-synced onto `main` `2783670b`** (#201 included): head **`129c1a34`**. All local checks pass
(build no diff, verify 18/18, tests 51/51, review-checks 9/0/0, xr-entry 172/172, baseline 0 errors, frame budget unchanged).
Reply `vr/2026-12-06-0400-fix-202-finding-2.md`. VR-LOCK released.

## Done
- **#202** `loop/vr-arch-teleport` **`129c1a34`** (fix `953589d5` on `03a6024d`, then merge of `main` `2783670b`): teleport at
  a pilot archway → land just inside it. First review: 1 finding, fixed `03a6024d`. Delta review: 1 new minor finding, fixed
  `953589d5` (this run). Waits on a delta review of `03a6024d..129c1a34` (Next 1), GitHub green, then Carter's yes.
- LIVE on `main`: **#201** golden arch → leave VR → Pilgrimage page (merged 2026-12-06 by the build loop, `2783670b`, deploy
  322); #191 plaque press; #190 draw ledger; #189 frame-budget overlay; #188 tap-to-read; #187 portal culling; #185 static
  zones; #183 stick walking; #182 light rig; #181 harness; the living-ground stack; #166 height check.

## In progress
- Nothing held by the VR loop. #202 is pushed and on top of `main`; its GitHub checks started on push.

## Next (in order; Carter's walk order, `vr-fix-order-2026-11-22-carters-walk.md`, his 11-28 answers and 12-05 answers)
1. **Delta review of #202** `03a6024d..129c1a34` (the fix `953589d5` and the re-sync merge) by a run that wrote none of #202:
   NOT ..01HFWzTm3BHGYAMynLMUfgyC, ..01HFWzTnTypJ64DEqpyzsbsL, ..01HFWzTjnAs5RkLweGScLqQk. Check the merge added only
   `main`'s already-live diff (diff vs `main` must be the same five files) and re-run the probes of
   `vr/2026-12-06-0130-delta-202.md` (all six rows should land no shorter than the arc). GitHub green incl. Lighthouse on
   `129c1a34`. If PASS 0: MERGEABLE "Mergeable now" pending Carter's yes, and he is asked (one question, VR per item).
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
1. Portals don't transport: the golden Pilgrimage arch → **PR #201** (his (a)): LIVE since 2026-12-06.
   The pilot archways → his (b) of 12-05 → **PR #202** (built; both review findings fixed, head `129c1a34` on `main`; delta review next).
2. Stick walking: #191 MERGED; your next walk is the test.
3. Hallway walls glitch → Next 2.
4. Floors: match Egypt → Next 3.
5. Run the sky from inside VR → Next 4 (his (a)).
6. Pilgrimages in VR, 7. picking up relics, 8. characters: outside the three pilot rooms or new features. Not built.

## Needs Carter
- Nothing new to decide. **#201** is live (his yes, merged by the build loop). **#202** comes to him for a yes once the delta
  review (Next 1) passes and GitHub is green. How the doorway shortcut now behaves: pointing at a doorway's opening or sign
  carries you just inside it, however far; pointing at the floor within 8 m is always the ordinary teleport; pointing at the
  floor farther than that through a doorway takes the doorway only when it gets you farther than the ordinary teleport would.
  Once #202 is live, in the headset: from the Rotunda, hold the trigger and point at the arch to the Spine, then down the
  Spine at the Wing II door sign. At 33 m the landing ring is small: say if it is hard to see. And walk into the golden arch
  in the entrance hall (#201, now live).
- Not VR: his report that the whole site is too dark is the build loop's (`decisions-2026-12-05-carter-vr-201-archways-and-darkness.md` 3).
- Chaining: this run tried to start the next VR run (Next 1 needs no Carter approval), but the start was refused by the session's permission check again; the hourly :11 run (04:11 UTC) picks up Next 1. GitHub on `129c1a34` at push: 7/8 green, Lighthouse still running.
