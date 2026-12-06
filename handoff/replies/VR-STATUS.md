# VR loop STATUS (overwritten every run)

**As of:** 2026-12-06 ~14:05 UTC. This run (session ..01HFWzTotNHes3D5yyH6u5Kb): **Next 2 measured: PR #210** (`loop/vr-floors-egypt`
`1366e6ff`, one measuring tool, no site change). Finding (heights): the corridor matches Egypt; **ch03 does not: 82 % of its floor is water vs Egypt's 28 %** (parallel run
..TnDFn, fix ready on `loop/vr-floors-match-egypt` `d922f1b4`, no PR);
the ground still under glass on the headset route is the Spine and the entrance hall (outside the pilot rooms); the Rotunda
has no ground. That is a question for Carter (below). Reply `vr/2026-12-06-1405-floor-match.md`, shots
`vr/2026-12-06-floor-match.png`. VR-LOCK released. #202 is being merged by the build loop (its LOCK, 13:59Z).

## Done
- **#210** `loop/vr-floors-egypt` **`1366e6ff`**: `tools/floor-match.js` measures the headset route against Egypt's floor.
  Local checks pass. Not finished: the ch03 marsh fix (`d922f1b4`) is to be folded in (Next 2). Waits on: independent review by a run that wrote none of it, GitHub green incl. Lighthouse, Carter's yes.
- **#209** `loop/vr-hall-walls` **`7c9d01c9`** (on #202 `249a4077`): headset lamp lights fade from lamp to lamp (walk item 3).
  **Independent review PASS 0** (this run); GitHub 7/7 green incl. Lighthouse. **Waiting on Carter's yes** (VR, per item). Then,
  after #202 merges: re-sync onto `main` (generated files rebuilt), delta check by a run that wrote none of the re-sync, green again.
- **#202** `loop/vr-arch-teleport` **`249a4077`**: teleport at a pilot archway → land just inside it. Reviews: first + three
  deltas + re-sync delta check, last PASS 0 on `249a4077`; GitHub 8/8 green. **Carter's yes given. Mergeable now**: the build
  loop merges it under LOOP.md "Merging" (if `main` moves first, re-sync again and delta-check).
- LIVE on `main`: **#201** golden arch → leave VR → Pilgrimage page (merged 2026-12-06 by the build loop, `2783670b`, deploy
  322); #191 plaque press; #190 draw ledger; #189 frame-budget overlay; #188 tap-to-read; #187 portal culling; #185 static
  zones; #183 stick walking; #182 light rig; #181 harness; the living-ground stack; #166 height check.

## In progress
- Nothing held by the VR loop.

## Next (in order; Carter's walk order, `vr-fix-order-2026-11-22-carters-walk.md`, his 11-28 answers and 12-05 answers)
0. **Re-sync #209 onto `main` once #202 has merged** (only then; generated files rebuilt, not hand-merged), then a delta
   check by a different run. Not before #202 is live. Not startable while #202 is unmerged: skip to Next 2.
1. Open from #209 (not built): the dado band is drawn on the wall's own plane with no polygon offset; no shimmer seen in the
   stand-in (software rendering), not ruled out on a headset GPU. Only if Carter still sees walls *shimmer* after #209.
2. **Floors match Egypt: fold the ch03 marsh fix into #210.** Take `loop/vr-floors-match-egypt` `d922f1b4` (marsh reed
   beds at the floor; water share 82 % → 34 %; ground-check's new 40 % rule) onto #210's branch, re-synced onto current
   `main` (cache versions bumped past main's, generated files rebuilt), full checks, before/after shots flat and headset,
   update #210's description and its table with the water column. Then an independent review by a run that wrote none of
   it (not ..TotNH, not ..TnDFn). Then, same branch: `feet` for `spine` and `hall` (Carter's (a), 14:05;
   `decisions-2026-12-06-carter-floors-spine-hall-a.md`), checks extended, budget measured before and after.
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
3. Hallway walls glitch → **PR #209** (built 2026-12-06: the headset's 2 lamp lights jumped between lamps; now they fade). Reviewed PASS 0 (12-06 10:20); ready for your yes.
4. Floors: match Egypt → PR #210: the corridor matches; Mesopotamia was mostly water underfoot (82 % vs Egypt's 28 %), a fix is being folded in; Spine and entrance hall are your call.
5. Run the sky from inside VR → Next 3 (his (a)).
6. Pilgrimages in VR, 7. picking up relics, 8. characters: outside the three pilot rooms or new features. Not built.

## Needs Carter
- **#202: Carter said yes** (2026-12-06, `decisions-2026-12-06-carter-yes-merge-202.md`). Delta-checked and green on
  `249a4077`; the build loop merges it. Nothing new needed from Carter. Once live, in the headset: from the Rotunda, hold the
  trigger and point at the arch to the Spine, then down the Spine at the Wing II door sign; say if the small landing ring at
  33 m is hard to see.
- Not VR: his report that the whole site is too dark is the build loop's (`decisions-2026-12-05-carter-vr-201-archways-and-darkness.md` 3).
- **#209 (hallway walls): Carter said yes** (2026-12-06 ~14:00, `decisions-2026-12-06-carter-yes-merge-209.md`); #202 is on `main` and #209 fast-forwards from it with no re-sync; the build loop merges it. Was: ready for your yes. Reviewed, 0 findings, all checks green. It goes live right after #202. Then in the
  headset: walk the Wing II corridor end to end and in and out of ch02/ch03; say if walls or floor still flare, darken or
  shimmer, and whether the soft half-second dim as a light moves to the next lamp feels fine.
- **Floors: ANSWERED (a), 2026-12-06 ~14:05** (`decisions-2026-12-06-carter-floors-spine-hall-a.md`): Spine and entrance
  hall get Egypt's ground at your feet, in #210 after the marsh fix. Was: Egypt's ground-at-your-feet covers the pilot rooms (Mesopotamia's water share being fixed in #210). Carry it to the Spine and the entrance
  hall too? (a) yes, both (recommended: they are the walk to the pilot rooms); (b) Spine only; (c) leave them under glass.
  The Rotunda keeps its planetarium floor either way. Shots: `vr/2026-12-06-floor-match.png`.
- Chaining: folding the marsh fix into #210 (Next 2) needs no Carter approval to build; this run starts the next VR run.
