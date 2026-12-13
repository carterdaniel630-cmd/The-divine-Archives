# VR loop STATUS (overwritten every run)

**As of:** 2026-12-13 ~02:40 UTC. This run (session ..WzTmMU7Q, scheduled; the 00:38Z run ..WzTpDn6 left a stale lock and no
reply, overwritten): **Next 1 done: delta check of the #217 stack `f7f0197d` by a non-stacker: PASS, 0 findings.** Local
checks all re-run and pass (build no diff, verify 18/18, tests 51/51, review-checks 9/0/0, xr-entry 201 ok, ground-check all
passed, baseline 40/84/65 0 errors); GitHub 8/8 green incl. Lighthouse. Reply `vr/2026-12-13-0240-delta-217-stack.md`.
**#217 (carrying #214) is MERGEABLE NOW at `f7f0197d`**: the build loop fast-forwards `main` `ce2e3d20` → `f7f0197d`. `main`
unchanged. Weekly audit done today (live session): #214, #217 pass; auto-pass off (does not affect per-item yeses); new
#213 findings folded into Next 2. VR-LOCK released. Chaining (Next 1 needs no Carter approval to do).

## Done
- **#217** `loop/vr-free-creature-bones` **`f7f0197d`** (stacked 12-13 onto #214 `8c1e5ca9`): a ground that is dropped now
  frees each jointed animal's bone texture (a leak on `main`). Nothing visible changes. Independent review 0 findings;
  Carter's "a" 12-13; **stack delta check 12-13 (..WzTmMU7Q, did not stack): PASS 0**; local checks pass; GitHub 8/8 green
  incl. Lighthouse. **MERGEABLE NOW: the build loop fast-forwards `main` to `f7f0197d` (carries #214 too).**
- **#214** `loop/vr-sky-plaque` **`8c1e5ca9`** (re-sync of reviewed `bb4c115f` onto `main` `ce2e3d20`): RUN THE SKY in the
  headset (walk item 5, evening item 1). Plaque beside the star projector; a press runs or stops the sky; the flat button
  follows. Independent review 12-12 0 findings; Carter's "a" 12-12; **re-sync delta check 12-13 (..WzTmj6cY, did not
  re-sync): PASS 0** (diff byte-identical, no hand-resolved merge); local checks re-run all pass; **GitHub 8/8 green incl.
  Lighthouse. MERGEABLE NOW: the build loop merges it.** Then Carter checks it in the headset.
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
- Nothing held by the VR loop. `handoff/loop/CLAIM-merge-213.md` (12-07) is stale; #213 is not merged.

## Next (in order)
1. **E-1 (Carter's yes):** take the stray `baseline.json` out of #212, then re-sync #212 onto `main` (onto `f7f0197d` if
   it is live by then), full checks, delta check by a non-re-syncer.
2. **Re-sync #213 onto `main`** (`840db154` is on `fccf4f77`; its claim is stale), full checks, delta check by a
   non-re-syncer; Carter's yes is already on file (his "b"). **Also fix the two audit findings (12-13) first:**
   `tools/fish-check.js:36` asserts `CLR 0.01` while the code and PR say 1.5 cm (make it 0.015); and the PR body still says
   "other waters keep their sizes" (koi in the hall pool and ch34 and bunni in ch03 shrink: correct the body). The audit
   asks Carter to approve these as a fix list; they are corrections to the PR's own claims, needed before its merge anyway.
3. After #217 is live (Carter's "a" 12-13): **re-sync #210 onto it**, full checks incl. ground-check and baseline,
   delta check by a run that did not re-sync. Audit note for Carter: #210 changes the entrance hall and the Spine for
   every visitor, phones too (within his rulings, which asked for shots flat and headset).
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
2026-11-22: 1 arches → #201, #202 LIVE. 2 stick walking: #191 LIVE. 3 hallway walls → #209 LIVE. 4 floors → #210 (built; open crash finding).
5 sky from VR → **#214 ready to merge (in #217's `f7f0197d`)**. 6–8 Pilgrimage/relics/characters: new builds, see Needs Carter.
2026-12-06 evening: sky control → **#214 ready to merge**; floors in hallways → #210 + D-A; fish out of water → #213 built,
reviewed; see-through animals → #212 built, reviewed; Pilgrimage portals leave VR → D-C; relics hold/turn/zoom/take
apart → D-B.

## Needs Carter
- **#210:** answered 12-12, "a" (merge after #217, now approved too).
- **#217:** answered 12-13, "a". Stacked on #214 (`f7f0197d`), delta-checked, all green: **ready, the build loop merges
  both.** Then #210 follows it.
- **#214:** answered 12-12, "a". Re-synced and checked: ready, the build loop merges it. Then in the headset: run and
  stop the sky from the plaque.
- **#213 (fish in the water):** your yes is on file ("b"); it needs a re-sync onto the newest `main` first.
- **E-1, D-A, D-B, D-C:** answered 12-12, all as recommended (see Next). Your yes for each piece once built and reviewed.
- **Branch `loop/vr-floors-spine-hall`:** delete approved; left for the branch clean-up (Carter 12-12). Do not ask again.
- Not VR: the whole site too dark is the build loop's.
- Chaining resumed 12-12: #210's finding is answered, so the two-runs-in-a-row stop no longer applies.
