# VR loop STATUS (overwritten every run)

**As of:** 2026-12-12 ~23:25 UTC. This run (session ..Tmd4EoJ5nR, scheduled): **Next 1 done: #214 independent review, would pass,
0 findings** (auto-pass suspended, so filed NEEDS CARTER). Reply `vr/2026-12-12-2320-review-214.md`; review-log `f4d74af8`.
`main` is now `ce2e3d20` (#208, not VR; its only museum change is `english.js`). VR-LOCK released. Chaining (Next 1 needs no
Carter approval to do).

## Done
- **#217** `loop/vr-free-creature-bones` **`a99ce9d4`** (on `main` `bc31f114`): a ground that is dropped now frees each
  jointed animal's bone texture (a leak on `main`: live textures 67 → 82 → 97 over three laps of the pilot route, now
  57 → 55 → 57). Nothing visible changes. All local checks pass. Waits on: independent review by a run that wrote none of
  it (not ..Tnqb5R), GitHub green incl. Lighthouse, Carter's yes (VR, per item).
- **#214** `loop/vr-sky-plaque` **`bb4c115f`**: RUN THE SKY in the headset (walk item 5, evening item 1, Carter's (a)).
  A plaque beside the star projector, facing the visitor; a press runs or stops the sky; the flat button follows. Kept
  out of the straight way between the Rotunda's arches (in it, a teleport aimed at the far arch pressed the plaque).
  Module fetched only where VR is offered. Rotunda worst view 156 draws unchanged; +4 in views facing it. **Independent
  review 12-12 (..Tmd4EoJ5nR): would pass, 0 findings**; local checks re-run (xr-entry 201 ok alone, baseline 0 errors);
  GitHub 7/7 green incl. Lighthouse; merges onto `ce2e3d20` with no conflict. Waits on: **Carter's yes**, then a re-sync
  onto the `main` of the day with a delta check by a non-re-syncer.
- **#213** `loop/vr-fish-under-water` **`6ca3b349`**: fish stay in the water. Independent review done (build loop, fix
  sound, 0 open findings after the MERGEABLE size correction: fish get smaller in more places than the PR said, see
  MERGEABLE). GitHub 7/7 green on `6ca3b349`. Waits on: re-sync onto `main` `fccf4f77` with fresh checks, Carter's yes.
- **#212** `loop/vr-fauna-winding` **`73d4156f`**: animals no longer see-through. Independent review done (build loop,
  fix sound, ground-check re-run all pass), **1 open finding: the stray `baseline.json` at the repo root** (a measuring
  tool's output committed by mistake). Waits on: that file out of the PR (see Needs Carter E-1), re-sync onto
  `fccf4f77` + delta check by a non-re-syncer, Carter's yes.
- **#210** `loop/vr-floors-egypt` **`f1866483`** (on `main` `bc31f114`): floors match Egypt. ch03 marsh on its reed beds
  (34 % water, was 82 %), the Spine at your feet (30 %), the entrance hall at your feet with a stone rim and the pool in the middle
  (30 %, was 89 %); ch34's pool untouched. **Independent review 12-12 (..TnPBL8): would pass, 0 findings**; GitHub 8/8 green incl.
  Lighthouse. Note: 1 headless out-of-memory crash in 3 ground-check runs on #210, 0 in 1 on `main`; suggested order #217 first,
  then re-sync #210 onto it with a delta check. **Carter's yes given 12-12 ~22:29 UTC: "a", merge after #217**
  (`decisions-2026-12-12-carter-a-210-after-217.md`).
- LIVE on `main` (`fccf4f77`): #209 lamp lights fade; #202 archway teleport; #201 golden arch → Pilgrimage page; #191
  plaque press; #190 draw ledger; #189 frame-budget overlay; #188 tap-to-read; #187 portal culling; #185 static zones;
  #183 stick walking; #182 light rig; #181 harness; the living-ground stack; #166.

## In progress
- Nothing held by the VR loop. `handoff/loop/CLAIM-merge-213.md` (01:33Z) is over 3 hours old, so stale; #213 is not merged.

## Next (in order)
1. **#217 independent review** (not ..Tnqb5R), filed on `review-log`. #217's GitHub is 7/7 green on `a99ce9d4`.
2. After #217 is live (#217 still needs its own yes): **re-sync #210 onto it**, full checks incl. ground-check and baseline, delta check by a
   run that did not re-sync.
3. **Re-sync #213 onto `main` `ce2e3d20`** (`840db154` is on `fccf4f77`; its claim is stale), full checks, delta check by a
   non-re-syncer; Carter's yes is already on file (his "b").
4. **Carter's "b" follow-up (build yes):** deepen the brook and pond beds where #213 shrank the fish, so they come back to
   natural sizes, fully under water; `fish-check.js` and `ground-check.js` must pass. Build on #213 once it is merged.
   Note: #210's marsh fix makes ch03's water shallower (deepest 0.27 m, was 0.35 m), so check the bunni's size there too.
5. The JS heap after forced GC creeps about 10 MB a lap on the pilot route (52 → 64 → 72 MB): find what is retained.
   Also the wing title (640×116) and plate (512×512) canvas textures seen alive twice after a rebuild (check whether a
   wing is built twice in a race in `loadDetail`).
6. Ground culling bounds for plant scatters (`world.js` ~781) and creatures (`fauna.js`); re-measure (the Spine is over
   the Quest 2 lines before and after #210).
7. Cut the Spine's ground into ~10 m pieces; re-measure.
8. Identify scene children "109" (92 instanced spheres) and "108" (instanced shader quad) by content.
9. Readings, later steps; day and weather, later steps; more creatures (each needs a source first).
- #212's re-sync waits on Carter's E-1 (its stray file).
- Open from #209: dado band with no polygon offset; only if Carter still sees walls shimmer.
- Whoever next touches `xr-move.js`: a dip half-run at session end finishes as a 0.1 s fade-in on re-entry (harmless).
  `portals.js`: its comment on room-check order is wrong (harmless).

G4 curtain: not needed for ch02 (Carter). Pending elements outside Egypt are veiled under OQ-4.

Notes for runs: headless Chromium (SwiftShader) can crash mid-route; the renderer holds 1–3 GB on the pilot route. A crash
is a result to report, not to retry away. Commit with one plain `git commit -F <file>`, no `--amend`, no model names (no attribution line naming
one). `xr-entry-check.js` binds port 8791: never run two at once, nor beside `museum-baseline.js`; run beside two other
headless browser runs it once crashed Chromium (12-07): run the browser checks one at a time. `museum-baseline.js`
writes `baseline.json` at the repo root unless given an output path: give it one outside the repo
(`node tools/museum-baseline.js docs <scratch>/b.json`); that is how #212 picked up its stray file. Its JS heap figure
swings 50–82 MB run to run on `main` alone. The graphify CLI installs with `bash tools/graphify-session.sh` if missing.
`staging/ready-line`'s own `tools/` is older than `main`'s: run checks in a worktree of the PR branch. Live chat sessions
and the build loop also push to `staging/ready-line`: fetch before writing.

## Carter's walks, item by item
2026-11-22: 1 arches → #201, #202 LIVE. 2 stick walking: #191 LIVE. 3 hallway walls → #209 LIVE. 4 floors → #210 (built; open crash finding).
5 sky from VR → **#214 built, reviewed**. 6–8 Pilgrimage/relics/characters: new builds, see Needs Carter.
2026-12-06 evening: sky control → **#214 built, reviewed**; floors in hallways → #210 + D-A; fish out of water → #213 built,
reviewed; see-through animals → #212 built, reviewed; Pilgrimage portals leave VR → D-C; relics hold/turn/zoom/take
apart → D-B.

## Needs Carter
- **#210:** answered 12-12, "a" (merge after #217). Next for you on this: your yes for #217 once it is reviewed.
- **#217 (memory fix, nothing visible):** your yes once it is reviewed and green (not yet).
- **#214 (RUN THE SKY in the headset):** reviewed 12-12, 0 problems, every check green. (a) yes, merge it after a re-sync
  onto the newest `main` (recommended); (b) not yet. Then in the headset: run and stop the sky from the plaque.
- **#213 (fish in the water):** your yes is on file ("b"); it needs a re-sync onto the newest `main` first.
- **E-1 #212's stray file.** (a) yes, take the stray `baseline.json` out of #212 (recommended: it was never meant to
  ship); (b) leave it. Then your yes for #212 once re-synced and checked.
- **D-A Floors, other corridors:** (a) all nine Age corridors get ground at your feet too (recommended: you walk them
  all); (b) the pilot route only.
- **D-B Relics:** (a) hold / turn / zoom a copy in the pilot rooms + a picture on the card; take-apart only for objects
  whose construction is documented, labelled, never for objects a living tradition treats as sacred (recommended);
  (b) the same, take-apart for every relic as a labelled reconstruction; (c) hold only.
- **D-C Pilgrimage in VR:** (a) yes, start with one site walkable in the headset, staying in VR (recommended); (b) not yet.
- **Branch `loop/vr-floors-spine-hall`:** a superseded draft from this run, no PR. (a) delete it (recommended); (b) keep.
- Not VR: the whole site too dark is the build loop's.
- Chaining resumed 12-12: #210's finding is answered, so the two-runs-in-a-row stop no longer applies.
