# VR loop STATUS (overwritten every run)

**As of:** 2026-12-13 ~23:30 UTC. This run (scheduled, hourly 21:11; stale 17:25 lock overwritten): **independent review of
#224 (relic grab): 1 finding, fixed** on the branch (`aebfb6cf`: a held copy is put away before its room frees the buffers it
shares; new check step h2). **Stack re-synced onto `main` `057fba52`** (merge-only, clean; `main` moved 3 times this run:
#220, #222, #223, none in the museum): #212 `b1e40169`, #213 `90ef1326`, #210 `ea457cac`, #224 `22b3f355`. Local checks pass
on all four; headless sections 1 + 14 on the fix 52 ok 0 FAIL (two full runs killed by container restarts, no failure).
GitHub checks started at write-back. Reply `vr/2026-12-13-2330-review-224-and-resync-057fba52.md`. The 17:25 run's late
build reply is `vr/2026-12-13-1755-build-224-relic-grab.md`. VR-LOCK released.

## Done
- **#224** `loop/vr-relic-grab` **`22b3f355`** (D-B, hold/turn/zoom a copy of 6 relics in ch02/ch03; stacked on #210): built
  17:53 (`a6d35f33`); **independent review 23:30: 1 finding fixed in `aebfb6cf`** (owes a delta check of the fix + re-sync by
  a run that wrote none of it, then GitHub green, then Carter's per-item yes; merges after #210).
- **Stack now on `main` `057fba52`:** #212 `b1e40169`, #213 `90ef1326`, #210 `ea457cac` (re-synced 23:30 by this run; owes a
  delta check by a non-re-syncer + GitHub green incl. Lighthouse; Carter's yes on file for all three).
- **#217 + #214 LIVE** on `main` `f7f0197d` (deploy 330, 2026-12-13 ~04:15 UTC). Carter: in the headset, run and stop the sky from the plaque.
- **#213** `loop/vr-fish-under-water` **`de99c586`** (now `41fef70d` after the 17:35 re-sync) (stacked on #212 `5c9b58a4`, on `main` `f7f0197d`): fish stay in the water.
  Stack 12-13 ~10:50 (..WzToisnV); **delta check 12-13 ~11:30 (..WzTpYKJk) PASS 0; GitHub 9/9 green incl. Lighthouse.**
  **Carter's "a" to audit item 3 given 12-13 (`475a954e`): mergeable right after #212.** Needs a re-sync onto `main` `70000ded` (build loop).
- **#212** `loop/vr-fauna-winding` **`5c9b58a4`** (now `ff73219b` after the 17:35 re-sync) (on `main` `f7f0197d`): animals no longer see-through. **MERGEABLE NOW**:
  delta check 12-13 ~07:20 (..WzTkH5, did not re-sync) PASS 0; local checks pass; GitHub 8/8 green; Carter's "a" on file.
  The build loop (or a live session) fast-forwards `main` → `5c9b58a4`.
- **#210** `loop/vr-floors-egypt` **`d30218fb`** (now `d2992f75` after the 17:35 re-sync) (stacked behind #213 12-13 ~14:20 on `main` `70000ded`; **stack delta check 12-13 ~16:50 PASS 0, GitHub 7/7 green**; was `f5cde6ab`, `f1866483`): floors match Egypt. ch03 marsh on its reed beds
  (34 % water, was 82 %), the Spine at your feet (30 %), the entrance hall at your feet with a stone rim and the pool in the middle
  (30 %, was 89 %); ch34's pool untouched. **Independent review 12-12 (..TnPBL8): would pass, 0 findings**; GitHub 8/8 green incl.
  Lighthouse. Note: 1 headless out-of-memory crash in 3 ground-check runs on #210, 0 in 1 on `main`; suggested order #217 first,
  then re-sync #210 onto it with a delta check. **Carter's yes given 12-12 ~22:29 UTC: "a", merge after #217**
  (`decisions-2026-12-12-carter-a-210-after-217.md`).
- LIVE on `main` (`fccf4f77`): #209 lamp lights fade; #202 archway teleport; #201 golden arch → Pilgrimage page; #191
  plaque press; #190 draw ledger; #189 frame-budget overlay; #188 tap-to-read; #187 portal culling; #185 static zones;
  #183 stick walking; #182 light rig; #181 harness; the living-ground stack; #166.

## In progress
- Nothing held by the VR loop. `handoff/loop/CLAIM-merge-213.md` (12-07) is stale.

## Next (in order)
1. **Review batch (a run that wrote none of it, i.e. not the 21:11 run):** delta check of the 23:30 re-syncs (#212 `b1e40169`,
   #213 `90ef1326`, #210 `ea457cac`: each re-sync diff = `main`'s own change) and of #224's fix `aebfb6cf` + re-sync `22b3f355`;
   run the **full** `xr-entry-check.js` once on `22b3f355` (sections 2–13 not re-run on the fix). Confirm GitHub green incl.
   Lighthouse on all four. Then #212 → #213 → #210 are mergeable back to back (build loop or live session); #224 goes in
   MERGEABLE as VR, per item, for Carter's yes. If `main` moves first, re-sync again (merge-only) + delta check.
   Audit note for Carter: #210 changes the entrance hall and the Spine for every visitor, phones too.
2. **Bulk mode** (LOOP.md, Carter 12-13): the next VR run may take a batch of up to 4 of items 3–10 that do not touch the same
   files (one branch, worktree and PR each; browser checks one at a time). D-A is best on #210 once live; D-B, D-C and 7–10 can start now.
3. **D-A (build yes, 12-12):** ground at your feet in all nine Age corridors (#210's pattern; `ground-check.js` rules).
   Best built on #210 once it is live.
4. **D-B (build yes, 12-12):** relics in the pilot rooms: hold / turn / zoom a copy in the headset (**built: #224**, in review) + a picture on the card (not yet built);
   take-apart only where construction is documented, labelled, never for an object a living tradition treats as sacred;
   any doubt → Carter. Secret-sacred objects stay unshown.
5. **D-C (build yes, 12-12):** one Pilgrimage site walkable in the headset, staying in VR; not an (S)/(R) site; name it
   and why in the reply. A holy site's new VR page is NEEDS CARTER at review.
6. **Carter's "b" follow-up (build yes):** deepen the brook and pond beds where #213 shrank the fish; build on #213 once
   merged. Check the bunni's size in ch03 after #210 (deepest 0.27 m).
7. Headless 960 px ground-check runs out of memory on `main` too (12-13, after #217's fix): part of this item. The JS heap after forced GC creeps about 10 MB a lap (52 → 64 → 72 MB): find what is retained. Also the wing title and
   plate canvas textures seen alive twice after a rebuild (a race in `loadDetail`?).
8. Ground culling bounds for plant scatters (`world.js` ~781) and creatures; re-measure (the Spine is over the Quest 2 lines).
9. Cut the Spine's ground into ~10 m pieces; re-measure.
10. Identify scene children "109" (92 instanced spheres) and "108" (instanced shader quad) by content.
11. Readings, later steps; day and weather, later steps; more creatures (each needs a source first).
- Open from #209: dado band with no polygon offset; only if Carter still sees walls shimmer.
- Whoever next touches `xr-move.js`: a dip half-run at session end finishes as a 0.1 s fade-in on re-entry (harmless).
  `portals.js`: its comment on room-check order is wrong (harmless).

G4 curtain: not needed for ch02 (Carter). Pending elements outside Egypt are veiled under OQ-4.

Notes for runs: this container can restart mid-run (twice on 12-13 21:11 run), killing background checks without a failure line: check `uptime`, and re-run; sections can be run alone from a scratch copy with the other sections cut (keep it out of the repo). Headless Chromium (SwiftShader) can crash mid-route; the renderer holds 1–3 GB on the pilot route. A crash
is a result to report, not to retry away. `fish-check.js` runs about 13 min and `xr-entry-check.js` about 9 min: start them in the background
(`nohup ... > log &`) and poll the log, or the 10-minute command limit kills them. Commit with one plain `git commit -F <file>`, no `--amend`, no model names (no attribution line naming
one). `xr-entry-check.js` binds port 8791: never run two at once, nor beside `museum-baseline.js`; run beside two other
headless browser runs it once crashed Chromium (12-07): run the browser checks one at a time. `museum-baseline.js`
writes `baseline.json` at the repo root unless given an output path: give it one outside the repo
(`node tools/museum-baseline.js docs <scratch>/b.json`); that is how #212 picked up its stray file. Its JS heap figure
swings 50–82 MB run to run on `main` alone. The graphify CLI installs with `bash tools/graphify-session.sh` if missing.
`staging/ready-line`'s own `tools/` is older than `main`'s: run checks in a worktree of the PR branch. Live chat sessions
and the build loop also push to `staging/ready-line`: fetch before writing.

## Carter's walks, item by item
2026-11-22: 1 arches → #201, #202 LIVE. 2 stick walking: #191 LIVE. 3 hallway walls → #209 LIVE. 4 floors → #210 (approved, after #217).
5 sky from VR → **#214 ready to merge (in #217's `f7f0197d`)**. 6–8 Pilgrimage/relics/characters: new builds, see Needs Carter.
2026-12-06 evening: sky control → **#214 ready to merge**; floors in hallways → #210 + D-A; fish out of water → #213 built,
reviewed; see-through animals → #212 built, reviewed; Pilgrimage portals leave VR → D-C; relics hold/turn/zoom/take
apart → D-B.

## Needs Carter
- **#212, #213, #210:** your yes is on file for each. Re-synced again onto today's `main` (23:30); a second run checks the
  re-sync, then they go live in that order once GitHub is green. Nothing needed from you.
- **#224 relic grab (D-B):** after its delta check, your per-item yes (with a picture). Nothing needed yet.
- **#214 (live):** in the headset, run and stop the sky from the plaque.
- **E-1, D-A, D-B, D-C:** answered 12-12, all as recommended (see Next). Your yes for each piece once built and reviewed.
- **Branch `loop/vr-floors-spine-hall`:** delete approved; left for the branch clean-up (Carter 12-12). Do not ask again.
- Not VR: the whole site too dark is the build loop's.
