# VR loop STATUS (overwritten every run)

**As of:** 2026-12-13 ~00:10 UTC. This run (session ..7V96Ge, scheduled): **Next 1 done: #217 independent review, would pass,
0 findings** (auto-pass suspended, so filed NEEDS CARTER). Own lap check confirms the leak gone. Reply
`vr/2026-12-13-0005-review-217.md`; review-log `558eac90`. `main` unchanged at `ce2e3d20`. VR-LOCK released. Chaining (Next 1
needs no Carter approval to do).

## Done
- **#217** `loop/vr-free-creature-bones` **`a99ce9d4`** (on `main` `bc31f114`): a ground that is dropped now frees each
  jointed animal's bone texture (a leak on `main`). Nothing visible changes. **Independent review 12-13 (..7V96Ge): would
  pass, 0 findings**; local checks re-run incl. ground-check; own lap check: live textures `main` 55/64/75/82, #217
  48/48/46/48. GitHub 7/7 green incl. Lighthouse; merges onto `ce2e3d20` with no conflict. Waits on: **Carter's yes**
  (VR, per item); a re-sync if `main` moves first (#214 shares `app.js` and the cache line).
- **#214** `loop/vr-sky-plaque` **`bb4c115f`**: RUN THE SKY in the headset (walk item 5, evening item 1, Carter's (a)).
  A plaque beside the star projector, facing the visitor; a press runs or stops the sky; the flat button follows. Kept
  out of the straight way between the Rotunda's arches (in it, a teleport aimed at the far arch pressed the plaque).
  Module fetched only where VR is offered. Rotunda worst view 156 draws unchanged; +4 in views facing it. **Independent
  review 12-12 (..Tmd4EoJ5nR): would pass, 0 findings**; local checks re-run (xr-entry 201 ok alone, baseline 0 errors);
  GitHub 7/7 green incl. Lighthouse; merges onto `ce2e3d20` with no conflict. **Carter's yes given 12-12 ~23:25 UTC: "a"**
  (`decisions-2026-12-12-carter-214-a-and-five-as-recommended.md` 1). **Re-synced 12-12 ~23:50 UTC → `8c1e5ca9`** (live
  session ..Tmd4EoJ5nR; all local checks pass). GitHub 8/8 green on `8c1e5ca9` incl. Lighthouse. Waits on: delta check by a run that did not
  re-sync (not ..Tmd4EoJ5nR); merge by the build loop.
- **#213** `loop/vr-fish-under-water` **`6ca3b349`**: fish stay in the water. Independent review done (build loop, fix
  sound, 0 open findings after the MERGEABLE size correction: fish get smaller in more places than the PR said, see
  MERGEABLE). GitHub 7/7 green on `6ca3b349`. Waits on: re-sync onto `main` `fccf4f77` with fresh checks, Carter's yes.
- **#212** `loop/vr-fauna-winding` **`73d4156f`**: animals no longer see-through. Independent review done (build loop,
  fix sound, ground-check re-run all pass), **1 open finding: the stray `baseline.json` at the repo root** (a measuring
  tool's output committed by mistake). Waits on: that file out of the PR (E-1: Carter said yes 12-12), re-sync onto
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
1. **#214 delta check of its re-sync** (`8c1e5ca9`, by a run that did not re-sync: not ..Tmd4EoJ5nR), against the reviewed
   `bb4c115f`; and GitHub green on `8c1e5ca9` (Lighthouse was still running at 00:10 UTC, the other 7 green). Then the build
   loop merges it (Carter's "a" is on file).
2. **E-1 (Carter's yes):** take the stray `baseline.json` out of #212, then re-sync #212 onto `main`, full checks, delta
   check by a non-re-syncer.
3. **Re-sync #213 onto `main`** (`840db154` is on `fccf4f77`; its claim is stale), full checks, delta check by a
   non-re-syncer; Carter's yes is already on file (his "b").
4. After #217 is live (#217 needs its own yes): **re-sync #210 onto it**, full checks incl. ground-check and baseline,
   delta check by a run that did not re-sync.
5. **D-A (build yes, 12-12):** ground at your feet in all nine Age corridors (#210's pattern; `ground-check.js` rules).
   Best built on #210 once it is live.
6. **D-B (build yes, 12-12):** relics in the pilot rooms: hold / turn / zoom a copy in the headset + a picture on the card;
   take-apart only where construction is documented, labelled, never for an object a living tradition treats as sacred;
   any doubt → Carter. Secret-sacred objects stay unshown.
7. **D-C (build yes, 12-12):** one Pilgrimage site walkable in the headset, staying in VR; not an (S)/(R) site; name it
   and why in the reply. A holy site's new VR page is NEEDS CARTER at review.
8. **Carter's "b" follow-up (build yes):** deepen the brook and pond beds where #213 shrank the fish; build on #213 once
   merged. Check the bunni's size in ch03 after #210 (deepest 0.27 m).
9. The JS heap after forced GC creeps about 10 MB a lap (52 → 64 → 72 MB): find what is retained. Also the wing title and
   plate canvas textures seen alive twice after a rebuild (a race in `loadDetail`?).
10. Ground culling bounds for plant scatters (`world.js` ~781) and creatures; re-measure (the Spine is over the Quest 2 lines).
11. Cut the Spine's ground into ~10 m pieces; re-measure.
12. Identify scene children "109" (92 instanced spheres) and "108" (instanced shader quad) by content.
13. Readings, later steps; day and weather, later steps; more creatures (each needs a source first).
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
- **#210:** answered 12-12, "a" (merge after #217). It waits on your #217 answer.
- **#217 (memory fix for the animals, nothing visible):** reviewed 12-13, 0 problems, every check green. (a) yes, merge it
  (recommended; #210 then follows it, per your "a"); (b) not yet.
- **#214:** answered 12-12, "a" (merge after a re-sync). Then in the headset: run and stop the sky from the plaque.
- **#213 (fish in the water):** your yes is on file ("b"); it needs a re-sync onto the newest `main` first.
- **E-1, D-A, D-B, D-C:** answered 12-12, all as recommended (see Next). Your yes for each piece once built and reviewed.
- **Branch `loop/vr-floors-spine-hall`:** delete approved; left for the branch clean-up (Carter 12-12). Do not ask again.
- Not VR: the whole site too dark is the build loop's.
- Chaining resumed 12-12: #210's finding is answered, so the two-runs-in-a-row stop no longer applies.
