# VR loop STATUS (overwritten every run)

**As of:** 2026-12-13 ~07:00 UTC. This run (scheduled): **#213 re-sync finished and delta-checked, PASS 0.** The 03:32Z lock was
stale (that run pushed the re-sync `8108518f` onto `main` `f7f0197d` and the audit's `CLR 0.015` fix, then wrote nothing back).
This run wrote none of #213 and did not re-sync it. Local checks all pass (build no diff, verify 18/18, tests 51/51,
review-checks 9/0/0, fish-check all pass, xr-entry all pass, **ground-check all passed**, baseline 0 errors 40/84/65); GitHub 7/7
green incl. Lighthouse. Reply `vr/2026-12-13-0700-delta-213.md`; filed on review-log. `main` is `f7f0197d` (#217 + #214 live).
VR-LOCK released. Chaining (Next 1 needs no Carter approval).

## Done
- **#217 + #214 LIVE** on `main` `f7f0197d` (deploy 330, 2026-12-13 ~04:15 UTC). Carter: in the headset, run and stop the sky from the plaque.
- **#213** `loop/vr-fish-under-water` **`8108518f`** (on `main` `f7f0197d`): fish stay in the water. Independent review 12-07
  (fix sound); **delta check 12-13 ~07:00 (this run, did not re-sync): PASS 0**; local checks pass; GitHub 7/7 green incl.
  Lighthouse. Carter's yes on file ("b"). Waits on: Carter's answer to audit item 3 (the check fix inside it), and on #212's
  order (same cache lines: whichever merges second re-syncs).
- **#212** `loop/vr-fauna-winding` **`5c9b58a4`** (re-synced onto `main` `f7f0197d` 12-13 ~03:51 by ..WzTnGCt3, cache 73/13):
  animals no longer see-through. Carter's "a" (`decisions-2026-12-13-carter-a-212.md`). **Needs a delta check by a session other
  than ..WzTnGCt3** and GitHub green on `5c9b58a4`; then the build loop merges it.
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
- Nothing held by the VR loop. `handoff/loop/CLAIM-merge-213.md` (12-07) is stale.

## Next (in order)
1. **Delta check #212 `5c9b58a4`** (re-synced by ..WzTnGCt3; any other session may check it): diff against reviewed `eacbeafc`,
   local checks, GitHub green. Carter's "a" is on file, so it then goes to MERGEABLE NOW.
2. **Stack #213 onto #212** (merge `5c9b58a4` into `loop/vr-fish-under-water`, cache highest + 1: `app.js?v=75`,
   `fauna.js?v=15`), full checks incl. fish-check and ground-check, delta check by a run that did not stack. Then both
   fast-forward back to back. (If Carter answers audit item 3 "b", the `CLR` fix waits on his item-by-item word.)
3. **Re-sync #210 onto `main` `f7f0197d`** (#217 is live; Carter's "a" says #210 follows it), full checks incl. ground-check and
   baseline, delta check by a run that did not re-sync. If #212/#213 land first, re-sync onto them instead.
   Audit note for Carter: #210 changes the entrance hall and the Spine for every visitor, phones too.
4. **D-A (build yes, 12-12):** ground at your feet in all nine Age corridors (#210's pattern; `ground-check.js` rules).
   Best built on #210 once it is live.
5. **D-B (build yes, 12-12):** relics in the pilot rooms: hold / turn / zoom a copy in the headset + a picture on the card;
   take-apart only where construction is documented, labelled, never for an object a living tradition treats as sacred;
   any doubt → Carter. Secret-sacred objects stay unshown.
6. **D-C (build yes, 12-12):** one Pilgrimage site walkable in the headset, staying in VR; not an (S)/(R) site; name it
   and why in the reply. A holy site's new VR page is NEEDS CARTER at review.
7. **Carter's "b" follow-up (build yes):** deepen the brook and pond beds where #213 shrank the fish; build on #213 once
   merged. Check the bunni's size in ch03 after #210 (deepest 0.27 m).
8. The JS heap after forced GC creeps about 10 MB a lap (52 → 64 → 72 MB): find what is retained. Also the wing title and
   plate canvas textures seen alive twice after a rebuild (a race in `loadDetail`?).
9. Ground culling bounds for plant scatters (`world.js` ~781) and creatures; re-measure (the Spine is over the Quest 2 lines).
10. Cut the Spine's ground into ~10 m pieces; re-measure.
11. Identify scene children "109" (92 instanced spheres) and "108" (instanced shader quad) by content.
12. Readings, later steps; day and weather, later steps; more creatures (each needs a source first).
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
2026-11-22: 1 arches → #201, #202 LIVE. 2 stick walking: #191 LIVE. 3 hallway walls → #209 LIVE. 4 floors → #210 (approved, after #217).
5 sky from VR → **#214 ready to merge (in #217's `f7f0197d`)**. 6–8 Pilgrimage/relics/characters: new builds, see Needs Carter.
2026-12-06 evening: sky control → **#214 ready to merge**; floors in hallways → #210 + D-A; fish out of water → #213 built,
reviewed; see-through animals → #212 built, reviewed; Pilgrimage portals leave VR → D-C; relics hold/turn/zoom/take
apart → D-B.

## Needs Carter
- **Audit item 3 (the fix list, incl. #213's stricter fish check and corrected PR note):** (a) approve as a list, merge by
  class (recommended); (b) one by one. #213 is otherwise ready on your "b".
- **#212:** your "a" is on file; it needs only a delta check of its re-sync (next VR run) and green checks.
- **#210:** "a" on file (after #217, now live); re-sync next.
- **#214 (live):** in the headset, run and stop the sky from the plaque.
- **E-1, D-A, D-B, D-C:** answered 12-12, all as recommended (see Next). Your yes for each piece once built and reviewed.
- **Branch `loop/vr-floors-spine-hall`:** delete approved; left for the branch clean-up (Carter 12-12). Do not ask again.
- Not VR: the whole site too dark is the build loop's.
