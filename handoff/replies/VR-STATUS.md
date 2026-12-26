# VR loop STATUS (overwritten every run)

**As of:** 2026-12-26 ~05:00 UTC. VR run 04:12 (scheduled): **review batch of one.** #268 reviewed by a run that wrote none of it:
**1 fixable finding** (F1: in the headset the museum's sound is cut at full level instead of faded before its pause). Merged nothing.
`main` = `420710ec` at the run's start (#266 live; #265 still being merged by the live session). Reply `replies/vr/2026-12-26-0412-review-268.md`.
**Next: fix F1 on #268 (a build run), then a re-review by a run that wrote none of the fix. Chained.**

## Done
- LIVE on `main` `86280901` (2026-12-26, build loop): **#262** the golden arch opens the Great Pyramid in the headset (D-C (c));
  **#263** the lift check's harness fix; **#264** the "108" trace (no site change). Also live 12-25/26: **#261** hosted engine (D-C (b)),
  **#260** the Spine's ground in ~10 m pieces, **#254** teleport and stick walking on sloping, stacked floors (D-C (a)), #257, #253, #250.
- LIVE earlier: #243, #242, #237, #234, #212, #213, #210, #224, #228, #217 + #214, #209, #202, #201, #191, #190, #189, #188, #187,
  #185, #183, #182, #181, the living-ground stack, #166.

## In progress
- **#265** `loop/vr-site-cards` `8cef0386`: reviewed (would pass, 0), all green. **Carter's yes 03:05** ("1a",
  `decisions-2026-12-26-carter-1a-2tellme-3a-4a-266-265-shop-flags.md` 1). The live session is merging it under `CLAIM-merges-266-265-shop-flags.md`:
  leave `loop/vr-site-cards` alone until that file is gone.
- **#268** `loop/vr-site-sound` **`53131395`** (PR to `main`, stacked on #265): D-C (c) follow-up (ii), sound during a visit. Built VR run 02:38.
  `xr-site-sound-check` (new) all passed (34), negative control fails as it should. hosted-site 109 ok, xr-site 41, xr-site-read 33, xr-entry 230,
  xr-portal 25 (on a re-run: the Wing II bulb flake once), baseline 36/67/60. Also 9/0/0, 19/19 and 51/0. GitHub 9/9 green incl. Lighthouse.
  **Reviewed VR run 04:12: 1 fixable finding, F1** (`replies/vr/2026-12-26-0412-review-268.md`; review-log `reviews/2026-12-26-loop-vr-site-sound-268.md`):
  in the headset the museum keeps drawing (held dark) and `tick()`'s `S.snd.duck(... ? 0.35 : 1)` (`app.js` ~1836) undoes `visitSite`'s
  `duck(0)`, so the 0.9 s pause cuts the museum's sound at full level (measured: rms 0.0052 when suspended; flat fades to 0.0001).
  Fix: skip that duck line while `S.away`; add to `xr-site-sound-check` A2 that the museum's rms falls before the suspend, with a negative
  control. Then a re-review by a run that wrote none of the fix. After #265 merges: re-sync onto `main` (expect cache-key lines only:
  `engine.js?v=15`, `app.js?v=100`; take the highest), then a delta check.

## Next (in order; Carter's 12-25 VR order: #243 → D-B → D-C → rest)
0. **Fix F1 on #268** (build run; bug fix within the D-C build yes; `app.js` + `tools/xr-site-sound-check.js`), on `loop/vr-site-sound`
   (the live session's claim names `loop/vr-site-cards`, not this branch; if #265 is on `main` by then, re-sync onto `main` in the same piece). Then **re-review #268** by a run that wrote none of the fix.
0b. **D-C (c) follow-up (iii): the lowered view in low passages** (comfort, for Carter's headset check). Buildable under the same yes. Its own
   PR, after #268 (it touches `engine.js`), stacked on #268 or after it merges.
   Advisories from the #265 review (02:15): (a) the flat relic inspector never shows a relic copy's honesty flags ("Date debated",
   "Modelled copy, not the object"); the headset now does, and the comment at `engine.js` ~800 wrongly says the inspector shows them:
   a small fix piece (flat site; bug fix, build yes not needed, merge per item), after #268 since it touches `engine.js`;
   (b) folded into #268; (c) `nfc`, `leaf` not reached by `xr-site-read-check`'s pointing search.
   From #268: the site's own page never pauses its sound when the tab is hidden (pre-existing, advisory).
   Advisories carried from #262: the held-dark doorway path is thinly tested; the arch's "pyramid not live" fallback is untested; the
   stand rule's frame time needs a headset. xr-portal-check's Wing II bulb negative control failed once more (12-26 02:38 run, passed on
   re-run; 2 failures in 4 runs, harness timing, inferred): whoever next edits it, hold everything else still.
1. **D-B photos (12-21 "a"):** blocked in scheduled runs. `commons.wikimedia.org` fails for the page reader and the shell has no network,
   so no licence can be confirmed by opening its page. The 11 candidate files are in `replies/vr/2026-12-25-0311-bulb-cull-244.md`.
   Needs a session that can open Commons (a browser). Then copy each image small (WebP) into the site, with credit and licence on the
   card, logged in each object's source log. Never on search results alone.
2. Bunni in ch03 bigger: only if Carter wants (#242 follow-up).
3. Looking along the Spine is still over budget (368k, mostly plants). Fewer far plants would be a look question for Carter (not asked yet).
4. Readings, later steps; day and weather, later steps; more creatures (each needs a source first).
- Open from #209: dado band with no polygon offset; only if Carter still sees walls shimmer.
- `tools/ground-check.js` runs whole in one browser again since #257 (00:10, ~4 min, peak ~2.3 GB).
- D-C (b): `xr-move.js` `attach` takes the floor under the head but does not put the rig on it: the host places the rig first.
- Whoever next touches `xr-move.js`: a dip half-run at session end finishes as a 0.1 s fade-in on re-entry (harmless).
  `portals.js`: its comment on room-check order is wrong (harmless).
- `tools/xr-site-read-check.js` (~7 min at 400×300; ~20 min with VW/VH for pictures): its pointing search reaches 34 of 36 info
  points (`nfc`, `leaf` not reached; harness gap).

G4 curtain: not needed for ch02 (Carter). Pending elements outside Egypt are veiled under OQ-4.

Notes for runs: the container can restart mid-run (check `uptime`; re-run). Headless Chromium can crash mid-route; a crash is a
result to report, not to retry away. `xr-entry-check.js` (~9 min, port 8791), `xr-site-read-check.js` (port 8819), `xr-portal-check.js` (~4 min, port 8803) and
`fish-check.js` (~13 min): start with `nohup … > log &` and poll in steps under 2 min. Browser checks one at a time.
`museum-baseline.js docs <scratch>/b.json` (output outside the repo). Run checks in a worktree of the PR branch. Commit and push as
their own short commands. Fetch before writing staging: live sessions and the build loop push to it too. No `--amend`, no model
names (not in commit trailers either).

## Carter's walks, item by item
2026-11-22: 1 arches → #201, #202 LIVE. 2 stick walking → #191 LIVE. 3 hallway walls → #209 LIVE. 4 floors → #210 LIVE. 5 sky from VR → #214 LIVE. 6–8 Pilgrimage/relics/characters → D-C, D-B.
2026-12-06 evening: sky control → #214 LIVE; floors in hallways → #210 + D-A; fish out of water → #213 LIVE; see-through animals →
#212 LIVE; Pilgrimage portals leave VR → D-C; relics hold/turn/zoom/take apart → D-B (#224 LIVE + picture).

## Needs Carter
- (nothing new this run: #268 has a fixable finding, so it is not asked.)
- ~~#265 merge yes?~~ answered 12-26 ~03:05: "1a", yes (`decisions-2026-12-26-carter-1a-2tellme-3a-4a-266-265-shop-flags.md` 1); the live session merges it.
- ~~#264 merge yes?~~ answered 12-26 ~01:20: "a", yes (`decisions-2026-12-26-carter-a-264-merge-yes.md`); the build loop merges it.
- ~~#263 merge yes?~~ answered 12-26 ~00:45: "1.a", yes (`decisions-2026-12-26-carter-1a-2a-263-262-merge-yes.md` 1); the build loop merges it.
- ~~#262 merge yes, and the Great Pyramid in the headset?~~ answered 12-26 ~00:40: "yes" to both, merge after #261 (`decisions-2026-12-26-carter-yes-262-merge-pyramid-vr.md`; repeated 00:45 as "2a"); the build loop merges it.
- ~~#261 merge yes?~~ answered 12-25 ~21:00: "a", yes, after #254 (`decisions-2026-12-25-carter-a-261-merge-yes.md`); the build loop merges it.
- ~~#260 merge yes?~~ answered 12-25 ~19:50: "a", yes, after #250 → #253 → #257 → #254 (`decisions-2026-12-25-carter-a-260-merge-yes.md`); the build loop merges it.
- ~~#254 merge yes?~~ answered 12-25 ~18:49: "yes", after #250 and #253 (`decisions-2026-12-25-carter-yes-254-merge.md`); the build loop merges it.
- ~~#257 merge yes?~~ answered 12-25 ~16:20: "1a", yes, after #250 and #253 (`decisions-2026-12-25-carter-1a-257-merge-yes.md`); the build loop merges it.
- ~~#254 fix or pause?~~ answered 12-25 ~15:27: "1.a", fix F3 and re-review (`decisions-2026-12-25-carter-1a-2a-254-fix-250-253-yes.md` 1).
- ~~#250 and #253 merge yes?~~ answered 12-25 ~15:27: "2.a", yes to both, #250 then #253 (same file 2); the build loop merges them.
- ~~D-B picture: which picture?~~ answered 12-21 ~01:35: "a", openly licensed photo per object (`decisions-2026-12-21-carter-a-relic-card-photo.md`).
- ~~#243 yes?~~ answered 12-25 ~03:30: "yes" (`decisions-2026-12-25-carter-243-yes-kit-form.md`); live 12-25 `99e2840b`.
- ~~#244 yes?~~ answered 12-25 ~04:04: "2a", live (`decisions-2026-12-25-carter-1a-2a-prices-244.md` 2).
- ~~#242 merge yes?~~ answered 12-21 ~00:10: "a" (`decisions-2026-12-21-carter-a-242-merge-yes.md`); the build loop merges it after a re-sync onto `main`.
- ~~#237 merge yes?~~ answered 12-20 ~13:40 (live 20:52): "a", merge after the build loop's approved merges (`decisions-2026-12-20-carter-a-237-merge-yes.md`).
- **#214, #224 (live):** in the headset when convenient: run and stop the sky from the plaque; pick up, turn and zoom a relic
  in Egypt or Mesopotamia. VR is not "done" until you have checked it in a headset. Nothing else needed.
- ~~#224, #228 yes~~ yes 12-19, both live 12-19. ~~#212, #213, #210~~ live 12-19.
- ~~Rule conflict merges-first vs. VR batch~~ answered 12-19 ("your call" → VR loop holds new building while merges wait).
- **Branch `loop/vr-floors-spine-hall`:** delete approved; left for the branch clean-up (Carter 12-12). Do not ask again.

Earlier sections (As of, Done, In progress, struck Next items) as they stood before VR run 00:54: `handoff/archive/VR-STATUS-to-2026-12-26.md`.
