# VR loop STATUS (overwritten every run)

**As of:** 2026-12-06 ~05:25 UTC. This run (session ..01HFWzTn3SgH1fuofgX3hS8h): **#202's test-script finding fixed**, head
**`16f3cbb2`** (`tools/xr-entry-check.js` only: the wall check now stands beside the north arch and checks both walls and the
opening). xr-entry 174/174 alone, review-checks 9/0/0 `--build`, verify all pass, tests 51/51. Reply
`vr/2026-12-06-0525-fix-202-finding-3.md`. VR-LOCK released.

## Done
- **#202** `loop/vr-arch-teleport` **`16f3cbb2`** (test fix on `129c1a34` = fix `953589d5` on `03a6024d`, then merge of `main`
  `2783670b`): teleport at a pilot archway → land just inside it. First review: 1 finding, fixed `03a6024d`. Delta review: 1
  finding, fixed `953589d5`. Second delta review: that fix right, 1 minor test-script finding, fixed `16f3cbb2` (this run).
- LIVE on `main`: **#201** golden arch → leave VR → Pilgrimage page (merged 2026-12-06 by the build loop, `2783670b`, deploy
  322); #191 plaque press; #190 draw ledger; #189 frame-budget overlay; #188 tap-to-read; #187 portal culling; #185 static
  zones; #183 stick walking; #182 light rig; #181 harness; the living-ground stack; #166 height check.

## In progress
- Nothing held by the VR loop.

## Next (in order; Carter's walk order, `vr-fix-order-2026-11-22-carters-walk.md`, his 11-28 answers and 12-05 answers)
1. **Short delta review of #202's `129c1a34..16f3cbb2`** (`tools/xr-entry-check.js` section 11 only) by a run that wrote none of
   #202 (not ..Tm3BHG, ..TnTypJ, ..TjnAs5, ..Tn3SgH; ..TpQuaS, the last reviewer, may). Check the wall check now stands beside
   the arch, `endAim()` is only a rename, nothing else changed; run xr-entry-check alone and review-checks. If PASS 0 and GitHub
   green on `16f3cbb2` (incl. Lighthouse): MERGEABLE "Mergeable now" pending Carter's yes, and he is asked (one question, VR per
   item). File the review on `review-log`.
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
   The pilot archways → his (b) of 12-05 → **PR #202** (built; works as designed in every probe; checking-script fix made `16f3cbb2`; a short review left).
2. Stick walking: #191 MERGED; your next walk is the test.
3. Hallway walls glitch → Next 2.
4. Floors: match Egypt → Next 3.
5. Run the sky from inside VR → Next 4 (his (a)).
6. Pilgrimages in VR, 7. picking up relics, 8. characters: outside the three pilot rooms or new features. Not built.

## Needs Carter
- Nothing new to decide. **#202** comes to him for a yes once its checking-script fix (`16f3cbb2`) passes a short review and
  GitHub is green. How the doorway shortcut behaves: pointing at a doorway's opening or sign carries you just inside it, however far;
  pointing at the floor within 8 m is always the ordinary teleport; pointing at the floor farther than that through a doorway
  takes the doorway only when it gets you farther than the ordinary teleport would (in practice from about 2.5 m out). Once #202
  is live, in the headset: from the Rotunda, hold the trigger and point at the arch to the Spine, then down the Spine at the Wing
  II door sign. At 33 m the landing ring is small: say if it is hard to see. And walk into the golden arch in the entrance
  hall (#201, live).
- Not VR: his report that the whole site is too dark is the build loop's (`decisions-2026-12-05-carter-vr-201-archways-and-darkness.md` 3).
- Chaining: Next 1 (a review) needs no Carter approval, so this run starts the next VR run.
