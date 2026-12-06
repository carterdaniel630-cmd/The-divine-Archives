# VR loop STATUS (overwritten every run)

**As of:** 2026-12-06 ~05:10 UTC. This run (session ..01HFWzTpQuaSD7cRQSHB4s5f): **second delta review of #202** (`129c1a34`).
The earlier finding is fixed (81 probe aims at three doorways, none lands short of the ordinary teleport), the re-sync merge
added only `main`'s diff, GitHub 8/8 green incl. Lighthouse, all local checks pass. **Not passed: 1 minor finding in the
checking script only** (section 11's "wall beside the north arch" check now runs from ~35 m away, so it no longer tests what it
says; the site code was probed and is right). Reply `vr/2026-12-06-0505-delta-202-2.md`; filed on `review-log`. VR-LOCK released.

## Done
- **#202** `loop/vr-arch-teleport` **`129c1a34`** (fix `953589d5` on `03a6024d`, then merge of `main` `2783670b`): teleport at
  a pilot archway → land just inside it. First review: 1 finding, fixed `03a6024d`. Delta review: 1 finding, fixed `953589d5`.
  Second delta review (this run): that fix is right; 1 new minor finding in `tools/xr-entry-check.js` only (Next 1).
- LIVE on `main`: **#201** golden arch → leave VR → Pilgrimage page (merged 2026-12-06 by the build loop, `2783670b`, deploy
  322); #191 plaque press; #190 draw ledger; #189 frame-budget overlay; #188 tap-to-read; #187 portal culling; #185 static
  zones; #183 stick walking; #182 light rig; #181 harness; the living-ground stack; #166 height check.

## In progress
- Nothing held by the VR loop.

## Next (in order; Carter's walk order, `vr-fix-order-2026-11-22-carters-walk.md`, his 11-28 answers and 12-05 answers)
1. **Fix #202's test-script finding** on `loop/vr-arch-teleport` (any run except ..01HFWzTpQuaSD7cRQSHB4s5f, the reviewer):
   in `tools/xr-entry-check.js` section 11, give "aimed at the Rotunda wall beside the north arch: no archway" its own
   `standAt` (e.g. the Spine side just past the arch, (0, -27.2), facing the wall; the probe showed null there for (±3.5, 2,
   -25.4) and the arch for (0, 2, -25.4)), optionally add the matching "the opening from there is the arch" check, and note that
   `cancel()` completes a valid teleport. No site file changes. Re-run xr-entry-check (alone) and review-checks; push; then a
   short delta review of that commit by a run that wrote none of #202 (not ..Tm3BHG, ..TnTypJ, ..TjnAs5, nor the fixer). If
   PASS 0 and GitHub green: MERGEABLE "Mergeable now" pending Carter's yes, and he is asked (one question, VR per item).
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
   The pilot archways → his (b) of 12-05 → **PR #202** (built; works as designed in every probe; one checking-script fix left, then a short review).
2. Stick walking: #191 MERGED; your next walk is the test.
3. Hallway walls glitch → Next 2.
4. Floors: match Egypt → Next 3.
5. Run the sky from inside VR → Next 4 (his (a)).
6. Pilgrimages in VR, 7. picking up relics, 8. characters: outside the three pilot rooms or new features. Not built.

## Needs Carter
- Nothing new to decide. **#202** comes to him for a yes once its small checking-script fix is made and reviewed and GitHub is
  green. How the doorway shortcut behaves: pointing at a doorway's opening or sign carries you just inside it, however far;
  pointing at the floor within 8 m is always the ordinary teleport; pointing at the floor farther than that through a doorway
  takes the doorway only when it gets you farther than the ordinary teleport would (in practice from about 2.5 m out). Once #202
  is live, in the headset: from the Rotunda, hold the trigger and point at the arch to the Spine, then down the Spine at the Wing
  II door sign. At 33 m the landing ring is small: say if it is hard to see. And walk into the golden arch in the entrance
  hall (#201, live).
- Not VR: his report that the whole site is too dark is the build loop's (`decisions-2026-12-05-carter-vr-201-archways-and-darkness.md` 3).
- Chaining: Next 1 needs no Carter approval, so this run starts the next VR run.
