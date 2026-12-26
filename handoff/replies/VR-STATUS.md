# VR loop STATUS (overwritten every run)

**As of:** 2026-12-26 ~18:50 UTC. VR run 18:32 (scheduled): **built #282** (fix 0e, second item: the relic inspector's links are
buttons, as on the room card; before, "Open the Vault entryThe evidence, honestly" ran together). Merged nothing. `main` = `741982a8`.
Reply `replies/vr/2026-12-26-1832-build-0e-inspector-links-282.md`.
**Next: review #282 (a run that wrote none of it). Chained.**

## Done
- LIVE on `main` `86280901` (2026-12-26, build loop): **#262** the golden arch opens the Great Pyramid in the headset (D-C (c));
  **#263** the lift check's harness fix; **#264** the "108" trace (no site change). Also live 12-25/26: **#261** hosted engine (D-C (b)),
  **#260** the Spine's ground in ~10 m pieces, **#254** teleport and stick walking on sloping, stacked floors (D-C (a)), #257, #253, #250.
- LIVE earlier: #243, #242, #237, #234, #212, #213, #210, #224, #228, #217 + #214, #209, #202, #201, #191, #190, #189, #188, #187,
  #185, #183, #182, #181, the living-ground stack, #166.

## In progress
- **#265** `loop/vr-site-cards` `8cef0386`: reviewed (would pass, 0), all green. **Carter's yes 03:05** ("1a",
  `decisions-2026-12-26-carter-1a-2tellme-3a-4a-266-265-shop-flags.md` 1). The live session's claim on it (03:05Z) went stale and was moved to
  `handoff/loop/_to_delete/` by the build loop 05:56; not merged yet (`main` `3f145384`). It is behind `main`: re-sync and green checks,
  then the build loop merges it.
- **#268** `loop/vr-site-sound` **`86d8b553`** (PR to `main`, stacked on #265): D-C (c) follow-up (ii), sound during a visit. Re-reviewed VR
  run 05:16: would pass, 0 findings; GitHub 7/7 green on `86d8b553`. **Carter's per-item yes 05:54** (`decisions-2026-12-26-carter-yes-268-merge.md`):
  the build loop merges it after #265, after a re-sync onto `main` (expect cache-key lines only: `engine.js?v=15`, `app.js?v=100`;
  take the highest), a delta check and green checks on the new head.
- **#272** `loop/vr-site-stoop` **`3d1cd9ef`** (PR to `main`, stacked on #268): D-C (c) follow-up (iii), the lowered view in low passages,
  only inside a dip to dark. Built VR run 05:45; **reviewed VR run 06:19: would pass, 0 findings** (review-log `94a93e69`); GitHub 9/9 green.
  **Carter's per-item yes 14:08** (`decisions-2026-12-26-carter-yes-272-merge.md`). Re-sync after #265 and #268 merge (keys `engine.js?v=16`, `app.js?v=101`: take the highest).
- **#273** `loop/vr-handback-veil` **`b0ee5c00`** (PR to `main`, stacked on #272): fix piece 0a. In the headset the museum's view opens once
  after a Pyramid visit (a negative frame step after the hand-back had wound the veil back toward dark). Built VR run 06:43.
  **Reviewed VR run 07:08: would pass, 0 findings** (review-log `691191be`); GitHub 8/8 green. **Carter's per-item yes 14:08** (`decisions-2026-12-26-carter-yes-272-273-merge.md`).
  Re-sync after #265, #268, #272 merge (key `app.js?v=102`: take the highest).

- **#275** `loop/vr-inspector-flags` **`a7a5483b`** (PR to `main`, stacked on #273): fix piece 0b, the flat relic inspector shows a
  relic copy's honesty flags (and the museum's inspector shows its "modelled rendition" note as a tag). Built VR run 11:11;
  **reviewed VR run 13:11: would pass, 0 findings**; GitHub 9/9 green. **Carter's per-item yes 15:15** (`decisions-2026-12-26-carter-a-275-merge-yes.md`); the build loop merges it. Re-sync after
  #265, #268, #272, #273 merge (keys `engine.js?v=17`, `app.js?v=103`, `museum.css?v=12`: take the highest).

- **#277** `loop/vr-check-timing` **`337b50b3`** (PR to `main`, stacked on #275): fix piece 0c, tools only (`xr-site-check`
  stick walk by distance not wall time; `xr-site-sound-check` A2 ≥ 3 reads; `xr-site-read-check` says why a point is not
  reached). Built VR run 16:11. **Reviewed VR run 16:52: would pass, 0 findings** (review-log `ff052ff1`); GitHub 7/7 green.
  **Carter's per-item yes 18:15** (`decisions-2026-12-26-carter-1a-277-278-merge-yes.md`); re-sync after #265 → #275 merge (no cache keys of its own).

- **#278** `loop/vr-markers-stone` **`5fa8fe29`** (PR to `main`, stacked on #277): fix piece 0d, the two markers in stone. `nfc` now
  stands in front of the lower gables' apex, `leaf` just under the leaf's north edge; site version 5 → 6; `xr-site-read-check`
  needs 36 of 36 (passes; fails on #277's head). Built VR run 17:07. **Reviewed VR run 17:31: would pass, 0 findings** (review-log
  `17f3648d`); GitHub 8/8 green. **Carter's per-item yes 18:15** (same file); merges after #277 (re-sync: `site.js` `version: 6` is its only key).

- **#281** `loop/vr-site-hidden-sound` **`3db24733`** (PR to `main`, stacked on #278): fix 0e, first item. A Pilgrimage site's own page
  now pauses its sound while the tab is hidden and plays again when shown (before, only a visit from the museum did). Engine key
  `v=18`, `app.js?v=104`. Built VR run 17:47. **Reviewed VR run 18:10: would pass, 0 findings** (review-log `77654fa5`); GitHub 9/9
  green, Lighthouse included. **Needs Carter's per-item yes**; merges after #278 (re-sync keys `engine.js?v=18`, `app.js?v=104`: take the highest).

- **#282** `loop/vr-inspector-links` **`f9ede779`** (PR to `main`, stacked on #281): fix 0e, second item. The inspector panel's link row
  (museum Vault cases and a site's relic copies) is buttons, as on the room card; the style was scoped to walkthroughs only. CSS only,
  key `museum.css?v=13`. Built VR run 18:32; own check `tools/inspector-links-check.js` all ok (26 inspectors × 2 sizes), fails on #281.
  **Needs an independent review**, then Carter's per-item yes; merges after #281 (re-sync key `museum.css?v=13`: take the highest).

## Next (in order; Carter's 12-25 VR order: #243 → D-B → D-C → rest)
00. ~~Review #273~~ done 07:08: would pass, 0 findings.
0a. ~~Fix piece: the hand-back's veil blip~~ built 06:43 → #273 (review above).
0b. ~~Fix piece: the flat relic inspector's honesty flags, and the frame step clamp~~ built 11:11 → #275, reviewed 13:11 (would pass).
0c. ~~The checks' own timing fixes~~ built 16:11 → #277 (sound A2 ≥ 3 reads; stick walk by distance; read check names why).
00b. ~~Review #277~~ done 16:52: would pass, 0 findings.
0d. ~~Fix piece: two markers in stone~~ built 17:07 → #278 (`nfc` before the gables, `leaf` under the leaf's edge; read check 36 of 36).
00c. ~~Review #278~~ done 17:31: would pass, 0 findings.
00d. ~~Review #281~~ done 18:10: would pass, 0 findings. Advisory: the sound check fakes a hidden tab (`document.hidden`); a real
   background tab and a headset's immersive session are untested (whoever next edits the sound check).
00e. **Review #282 (next):** a run that wrote none of it; check Lighthouse finished green on `f9ede779`.
0e. **Then (build, stacked on #282):** rest of the old 0c list (each small; any run). ~~The site's own page never pauses its sound when the tab is
   hidden~~ built 17:47 → #281. From #262: the held-dark doorway path is thinly tested; the arch's "pyramid not
   live" fallback is untested; the stand rule's frame time needs a headset. xr-portal-check's Wing II bulb negative control
   fails now and then (harness timing, inferred): whoever next edits it, hold everything else still.
   ~~From #275 review: in both inspectors the two Vault links run together as plain text~~ built 18:32 → #282.
   From #277 review: A2 tests only the last running read, so a cut to silence would pass as a fade (true before
   #277 too); whoever next edits it, check one read part-way down. From #277: once, at ~16 fps, xr-site-check b2 saw a height change at veil 0.546 (not the dip's darkest); passed in two
   real runs. Inferred: a long frame step lands the change before the peak. Whoever next edits `engine.js`.
   #272 review advisories (whoever next edits `engine.js`): (a) the duck reach test samples through walls; (b) leaning into a
   low passage while aiming a teleport keeps full height until the aim ends; (c) up to 24 `regionAt` calls per headset frame.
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
- `tools/xr-site-read-check.js` (~7 min at 400×300; ~20 min with VW/VH for pictures): with #278, reaches 36 of 36 info points
  and requires all of them.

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
- **#281 merge yes?** (a Pilgrimage site opened on its own page, e.g. the Great Pyramid page, now goes quiet while you are on
  another tab and comes back when you return.) Reviewed 18:10, would pass, 0 findings, green. Merges after #278.
  a) yes  b) not now. Recommend a.
- ~~#278 merge yes?~~ answered 12-26 ~18:15: "1a", yes, in order after #275 (`decisions-2026-12-26-carter-1a-277-278-merge-yes.md`); the build loop merges it.
- ~~#277 merge yes?~~ answered 12-26 ~18:15: "1a", yes, in order after #275 (`decisions-2026-12-26-carter-1a-277-278-merge-yes.md`); the build loop merges it.
- ~~#275 merge yes?~~ answered 12-26 ~15:15: "a", yes, after #273 (`decisions-2026-12-26-carter-a-275-merge-yes.md`); the build loop merges it.
- ~~#272 merge yes?~~ answered 12-26 ~14:08: "yes", after #265 and #268 (`decisions-2026-12-26-carter-yes-272-merge.md`); the build loop merges it.
- ~~#273 merge yes?~~ answered 12-26 ~14:08: "yes", after #272 (`decisions-2026-12-26-carter-yes-272-273-merge.md`); the build loop merges it.
- **For Carter's headset check (comfort, when convenient):** in the Great Pyramid's low passages the view now drops (and later rises)
  inside a short blink instead of gliding (#272, once merged). The entrance takes two blinks going in (its mouth, then the passage
  0.9 m on). If that feels like too many, or a glide felt better, say so.
- ~~#268 merge yes?~~ answered 12-26 ~05:54: "yes", after #265 (`decisions-2026-12-26-carter-yes-268-merge.md`); the build loop merges it.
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
