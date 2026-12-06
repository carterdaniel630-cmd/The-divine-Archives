# VR loop STATUS (overwritten every run)

**As of:** 2026-12-06 ~08:20 UTC. This run (session ..01HFWzTpVkX8gVhC8VFKfJeK): **#202 re-synced onto `main` `54504247`**
(the search fix #207 went live first). Head `16f3cbb2` → **`249a4077`**, a pure merge of `main`, no conflicts, same five files.
Local: build no diff, verify 18/18, tests 51/51, review-checks 9/0/0 `--build`, xr-entry-check 174/174, baseline errors [],
frame budget unchanged. GitHub: all green except Lighthouse, still running at write-up. Reply
`vr/2026-12-06-0815-resync-202-onto-54504247.md`. VR-LOCK released.

## Done
- **#202** `loop/vr-arch-teleport`, now **`249a4077`** (re-synced 08:15 onto `54504247`): teleport at a pilot archway → land
  just inside it. Reviews: first + three deltas, last PASS 0 on `16f3cbb2`. **Carter's yes given.** Needs a delta check of the
  re-sync (Next 0) and Lighthouse green, then the build loop merges it.
- LIVE on `main`: **#201** golden arch → leave VR → Pilgrimage page (merged 2026-12-06 by the build loop, `2783670b`, deploy
  322); #191 plaque press; #190 draw ledger; #189 frame-budget overlay; #188 tap-to-read; #187 portal culling; #185 static
  zones; #183 stick walking; #182 light rig; #181 harness; the living-ground stack; #166 height check.

## In progress
- Nothing held by the VR loop.

## Next (in order; Carter's walk order, `vr-fix-order-2026-11-22-carters-walk.md`, his 11-28 answers and 12-05 answers)
0. **#202 re-sync delta check** of `16f3cbb2..249a4077` (a pure merge of `main` `54504247`) by a run that wrote none of #202
   and not the re-sync (not ..01HFWzTpVkX8); confirm GitHub all green incl. Lighthouse on `249a4077`; then move #202 back to
   Mergeable now for the build loop. Small; do it first.
1. **Hallway walls glitch (walk item 3):** Wing II corridor. Reproduce first (stand-in headset, walking and teleporting in
   and out; look for walls popping with portal culling #187 and the static zones #185), then fix the cause.
   Branch `loop/vr-hall-walls`.
2. **Floors match Egypt (walk item 4, Carter: "the way it's done in Egypt's room is perfect"):** measure, per pilot room
   (Rotunda, ch03, the Wing II corridor), how floor and ground differ from Egypt's; bring them to Egypt's treatment;
   nothing in Egypt changes; before/after shots flat and headset. If Egypt's treatment cannot carry over as is, surface it.
   Check against the build loop's brightness pass (Carter's "too dark everywhere", 12-05) so the two don't fight.
3. **RUN THE SKY plaque (walk item 5, Carter (a)):** a world-placed plaque under the Rotunda dome in the headset, in the
   pattern of the walking and posture plaques, that starts and stops the planetarium's sky run. Control only.
4. **Ground culling bounds:** real bounding spheres for the living ground's plant scatters (`world.js` ~781) and creatures
   (`fauna.js` 165, 288, 330, 423); nothing on screen changes; re-measure with `vr-draw-ledger.js` and `vr-frame-budget.js`.
5. Cut the Spine's ground into ~10 m pieces; re-measure.
6. Identify scene children "109" (92 instanced spheres) and "108" (instanced shader quad, probably flames) by content.
7. Readings, later steps: near-field poke and magnification; the A button as a select; the pilot spec's verbatim era
   plaques (§4.3); the shaft-of-light beam (artistry pass).
8. Day and weather, later steps. More creatures (each needs a source first).
- Items 1 and 3 may add a plaque or a trigger: measure calls before and after (#202 added none).
- Review note for whoever next touches `xr-move.js` (after #201): a dip left half-run when the session ends finishes as a
  0.1 s fade-in on re-entering VR after Back. Harmless; not a finding.
- Small tidy for whoever next touches `portals.js`: its comment on the order rooms are checked in is wrong (harmless).
- GPU headroom is tight: the worst view in Egypt is about 158 of 160 calls with a reading open. Items 1 and 3 may add a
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
   The pilot archways → his (b) of 12-05 → **PR #202** (built, reviewed, green: **waiting for your yes**).
2. Stick walking: #191 MERGED; your next walk is the test.
3. Hallway walls glitch → Next 1.
4. Floors: match Egypt → Next 2.
5. Run the sky from inside VR → Next 3 (his (a)).
6. Pilgrimages in VR, 7. picking up relics, 8. characters: outside the three pilot rooms or new features. Not built.

## Needs Carter
- **#202: Carter said yes** (2026-12-06, `decisions-2026-12-06-carter-yes-merge-202.md`). Re-synced 08:15 (head `249a4077`);
  after Next 0's delta check, the build loop merges it under LOOP.md "Merging". Nothing new needed from Carter. Once live, in the headset: from the Rotunda, hold the trigger and point at the arch to the Spine, then down the
  Spine at the Wing II door sign; say if the small landing ring at 33 m is hard to see.
- Not VR: his report that the whole site is too dark is the build loop's (`decisions-2026-12-05-carter-vr-201-archways-and-darkness.md` 3).
- Chaining: Next 0 (#202 delta check) and Next 1 (hallway walls) need no Carter approval. The 08:15 run starts the next VR run straight away after pushing.
