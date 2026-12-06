# VR loop STATUS (overwritten every run)

**As of:** 2026-12-06 ~10:00 UTC. This run (session ..01HFWzTkmTUvk3Afnb3W3FQj): **Next 1, hallway walls glitch: cause found and
fixed, PR #209** `loop/vr-hall-walls` `7c9d01c9` (built on #202). In the headset only 2 lamp lights move at once to the nearest
lamps, so walls and floor flared or went dark in a single frame (Wing II corridor: up to 11.7 times the average in one step).
Now they fade from lamp to lamp (largest step 0.66). Checks: verify 18/18, tests 51/51, review-checks 9/0/0 `--build`,
xr-entry-check 179/179 alone (section 12 new: fails on main, passes here), portal check pass, museum-baseline 0 errors.
Reply `vr/2026-12-06-1000-hall-walls.md`. VR-LOCK released.

## Done
- **#209** `loop/vr-hall-walls` **`7c9d01c9`** (on #202 `249a4077`): headset lamp lights fade from lamp to lamp (walk item 3).
  Built and checked; **not reviewed yet**. Waiting to qualify: independent review (a run that wrote none of #209), GitHub
  green incl. Lighthouse, then Carter's yes per item. Re-sync onto `main` once #202 merges.
- **#202** `loop/vr-arch-teleport` **`249a4077`**: teleport at a pilot archway → land just inside it. Reviews: first + three
  deltas + re-sync delta check, last PASS 0 on `249a4077`; GitHub 8/8 green. **Carter's yes given. Mergeable now**: the build
  loop merges it under LOOP.md "Merging" (if `main` moves first, re-sync again and delta-check).
- LIVE on `main`: **#201** golden arch → leave VR → Pilgrimage page (merged 2026-12-06 by the build loop, `2783670b`, deploy
  322); #191 plaque press; #190 draw ledger; #189 frame-budget overlay; #188 tap-to-read; #187 portal culling; #185 static
  zones; #183 stick walking; #182 light rig; #181 harness; the living-ground stack; #166 height check.

## In progress
- Nothing held by the VR loop.

## Next (in order; Carter's walk order, `vr-fix-order-2026-11-22-carters-walk.md`, his 11-28 answers and 12-05 answers)
0. **Independent review of #209** (a VR run that wrote none of it; `reviews/REVIEWER.md` §3–§4; file on `review-log`). Check
   the fade feels right on paper: 0.3 s out + 0.3 s in, 0.5 m hysteresis, instant move past 22 m; flat path byte-for-byte
   the old behaviour; section 12's metric. If #202 has merged by then, re-sync #209 onto `main` first (generated files
   rebuilt, not hand-merged) and review the result.
1. Open from #209 (not built): the dado band is drawn on the wall's own plane with no polygon offset; no shimmer seen in the
   stand-in (software rendering), not ruled out on a headset GPU. Only if Carter still sees walls *shimmer* after #209.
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
- Item 3 may add a plaque or a trigger: measure calls before and after (#202 and #209 added none).
- Review note for whoever next touches `xr-move.js` (after #201): a dip left half-run when the session ends finishes as a
  0.1 s fade-in on re-entering VR after Back. Harmless; not a finding.
- Small tidy for whoever next touches `portals.js`: its comment on the order rooms are checked in is wrong (harmless).
- GPU headroom is tight: the worst view in Egypt is about 158 of 160 calls with a reading open. Item 3 may add a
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
   The pilot archways → his (b) of 12-05 → **PR #202** (built, reviewed, green, your yes given: the build loop merges it).
2. Stick walking: #191 MERGED; your next walk is the test.
3. Hallway walls glitch → **PR #209** (built 2026-12-06: the headset's 2 lamp lights jumped between lamps; now they fade). Review next.
4. Floors: match Egypt → Next 2.
5. Run the sky from inside VR → Next 3 (his (a)).
6. Pilgrimages in VR, 7. picking up relics, 8. characters: outside the three pilot rooms or new features. Not built.

## Needs Carter
- **#202: Carter said yes** (2026-12-06, `decisions-2026-12-06-carter-yes-merge-202.md`). Delta-checked and green on
  `249a4077`; the build loop merges it. Nothing new needed from Carter. Once live, in the headset: from the Rotunda, hold the
  trigger and point at the arch to the Spine, then down the Spine at the Wing II door sign; say if the small landing ring at
  33 m is hard to see.
- Not VR: his report that the whole site is too dark is the build loop's (`decisions-2026-12-05-carter-vr-201-archways-and-darkness.md` 3).
- **#209 (hallway walls):** nothing needed yet. Once reviewed and green it joins the batch for your yes. Your next walk is the real test: walk the Wing II corridor end to end and in and out of ch02/ch03; say if walls or floor still flare, darken or shimmer.
- Chaining: Next 0 (review #209) needs no Carter approval; this run starts the next VR run at once.
