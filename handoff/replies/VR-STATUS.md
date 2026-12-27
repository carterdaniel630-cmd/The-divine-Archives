# VR loop STATUS (overwritten every run)

**As of:** 2026-12-27 ~16:15 UTC. VR run 16:11 (scheduled): **held, nothing built or reviewed** (12-19 Q2). No change to the PRs since 15:11:
`main` still `c81528a6`; #281→#287 open, all clean. #286/#287 are still run 09:42's heads on ac139c15 (same tree as #285 `be4477aa`),
so they need only an ancestry merge onto be4477aa (`loop/NOTE-run-0942-vr-stack.md`). **The build loop took a fresh LOCK at 15:42**, so it
is running again. No new Carter ruling. Reply `replies/vr/2026-12-27-1611-hold-build-loop-active.md`. **Carter was notified once at
14:1x that the approved merges are stuck**; later VR runs do not repeat it unless something changes (a merge lands, or a new failure).
**Next: nothing that needs no Carter answer. Carter said yes to #281–#287; the build loop merges them in stack order.**
## Done
- LIVE on `main` `345efc21` (2026-12-26, build loop): **#268** site sound during a visit, **#272** the lowered view in low passages,
  **#273** hand-back veil, **#275** inspector honesty flags, **#277** check timing, **#278** markers in stone.
- LIVE on `main` `86280901` (2026-12-26, build loop): **#262** the golden arch opens the Great Pyramid in the headset (D-C (c));
  **#263** the lift check's harness fix; **#264** the "108" trace (no site change). Also live 12-25/26: **#261** hosted engine (D-C (b)),
  **#260** the Spine's ground in ~10 m pieces, **#254** teleport and stick walking on sloping, stacked floors (D-C (a)), #257, #253, #250.
- LIVE earlier: #243, #242, #237, #234, #212, #213, #210, #224, #228, #217 + #214, #209, #202, #201, #191, #190, #189, #188, #187,
  #185, #183, #182, #181, the living-ground stack, #166.

## In progress
- **#287** `loop/vr-held-dark` **`2e35039a`** (PR to `main`, stacked on #286): fix 0e. `tools/xr-site-check.js` section 6, on fresh pages:
  (a) the entrance module kept back 3 s: through the Vestibule's doorway, moved to the ledge and held at the veil's darkest every frame
  until the section is built, then open; (b) the module refused: the view still opens. Tools only. Built VR run 03:27: xr-site-check
  all passed (66 ok), 2 negative controls caught, build no diff, 19/19, 51/0, 10/0/0. **Reviewed VR run 03:46: would pass, 0 findings**
  (review-log `7558df72`; 2 own negative controls). GitHub all green, Lighthouse included. **Then Carter's per-item yes; merges after #286.**

- **#286** `loop/vr-arch-fallback` **`4b76728a`** (PR to `main`, stacked on #285): fix 0e. `tools/xr-entry-check.js` section 10 d: with the
  Great Pyramid not live, the arch dips, starts no visit, ends the session once, then opens the flat Pilgrimage list. Tools only. Built VR
  run 23:29; verified and PR opened VR run 01:11. **Reviewed VR run 03:05: would pass, 0 findings** (review-log `158e00cf`; 2 own
  negative controls). GitHub all green, Lighthouse included. **Then Carter's per-item yes; merges after #285.**

- **#265** `loop/vr-site-cards`: still OPEN at `6fdf79d8` (a re-sync merge commit); its reviewed commits (`296eef58`, `8cef0386`) are already
  on `main` through the #268 stack. For the build loop to close out as it sees fit (seen 20:11; not changed by the VR loop).

- **#285** `loop/vr-page-keys` **`e01fb0f1`** (PR to `main`, stacked on #284): fix 0e, the #283/#284 review's advisory. `tools/verify-pilgrimage.js`
  also checks `museum.html`'s museum.css key and the Pilgrimage index's pilgrimage.css key (and its template in `build-pages.js`) against the
  site pages' keys. Tools only, no `docs/` change. Built VR run 21:18 (pushed, no PR); verified and PR opened VR run 23:11: build no diff,
  19/19, 51/0, 10/0/0 --build; 3 negative controls each fail with 1 problem. **Reviewed VR run 23:20: would pass, 0 findings**
  (review-log `93c877a3`; 4 own negative controls). GitHub all green, **Lighthouse green 23:32** (seen VR run 01:11). Then Carter's per-item yes; merges after #284.

- **#281–#284: Carter's per-item yes GIVEN** 12-26 ~22:36 UTC ("Merge all five — #276 and VR #281–#284",
  `approval-merge-276-and-vr-281-284-2026-12-26.md`); the build loop merges them in stack order (#281 → #282 → #283 → #284).

- **#281** `loop/vr-site-hidden-sound` **`3db24733`** (PR to `main`, stacked on #278): fix 0e, first item. A Pilgrimage site's own page
  now pauses its sound while the tab is hidden and plays again when shown (before, only a visit from the museum did). Engine key
  `v=18`, `app.js?v=104`. Built VR run 17:47. **Reviewed VR run 18:10: would pass, 0 findings** (review-log `77654fa5`); GitHub 9/9
  green, Lighthouse included. **Carter's yes given 22:36**; merges after #278 (re-sync keys `engine.js?v=18`, `app.js?v=104`: take the highest).

- **#282** `loop/vr-inspector-links` **`f9ede779`** (PR to `main`, stacked on #281): fix 0e, second item. The inspector panel's link row
  (museum Vault cases and a site's relic copies) is buttons, as on the room card; the style was scoped to walkthroughs only. CSS only,
  key `museum.css?v=13`. Built VR run 18:32; own check `tools/inspector-links-check.js` all ok (26 inspectors × 2 sizes), fails on #281.
  **Reviewed VR run 20:11: would pass, 0 findings** (review-log `01efb66f`); GitHub 9/9 green, Lighthouse included.
  **Carter's yes given 22:36**; merges after #281 (re-sync key `museum.css?v=13`: take the highest). #281 is behind `main` `345efc21`: re-sync first.

- **#283** `loop/vr-arcade-keys` **`f1044026`** (PR to `main`, stacked on #282): fix 0e. The hidden Archive Arcade page loads the current
  engine and style keys (`engine.js?v=18`, `museum.css?v=13`, `pilgrimage.css?v=3`; it had kept v=12 / v=7 / v=1), and
  `tools/verify-pilgrimage.js` now checks every Pilgrimage page's keys against `build-pages.js`. Built VR run 20:29.
  **Reviewed VR run 21:01: would pass, 0 findings** (review-log `6a5a146c`); GitHub 9/9 green, Lighthouse included.
  **Carter's yes given 22:36**; merges after #282.

- **#284** `loop/vr-duck-walls` **`c56878a8`** (PR to `main`, stacked on #283): fix 0e, #272 advisory (a). In the headset a lower passage
  in reach lowers the view only when no stone stands between (a line 0.5 m over both floors). Engine `v=19`, `app.js?v=105`. Built VR
  run 20:29. **Reviewed VR run 21:01: would pass, 0 findings** (same review); GitHub 9/9 green, Lighthouse included. No real case on
  today's Great Pyramid (inferred): it guards the rule. **Carter's yes given 22:36**; merges after #283 (re-sync keys: take the highest).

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
00e. ~~Review #282~~ done 20:11: would pass, 0 findings. Advisories (pre-existing, not #282's): `pilgrimage/arcade.html`'s old keys built 20:29 → #283 (was: still loads
   `museum.css?v=7` / `engine.js?v=12`); on the phone the inspector's top toolbar wraps over the site's title text (a look question).
00f. ~~Review #283 and #284~~ done 21:01: both would pass, 0 findings. Advisories: verify-pilgrimage does not check the hand-written keys in
   `museum.html` / `pilgrimage.html` (both match today); #284's clear-line test could take a low passage up a step for walled if the
   line clips the riser (0 on the Great Pyramid, b2) — check that in any later room with a raised low passage.
00g. ~~Review #285~~ done 23:20: would pass, 0 findings. Advisory (cosmetic, pre-dates #285): the closing line says "links, relics and
   info points checked" though the count includes pages, and the file's header comment omits the key checks. Whoever next edits it.
00h. ~~Confirm #285's Lighthouse~~ green 23:32 (seen 01:11).
00i. ~~Review #286~~ done 03:05: would pass, 0 findings. Advisories (cosmetic): section 10 reads a, b, d, c; part d does not first check
   the fade peak is 0 before the step (part a does; not vacuous today).
00j. ~~Review #287~~ done 03:46: would pass, 0 findings. Advisories (cosmetic): "at its darkest" is tested as fade ≥ 0.85 (peak 0.9);
   6b asserts some held frame, not its order. Carried: after a refused section module the engine asks again every ~0.3–0.4 s while you
   stand in that section, logging each; a back-off would be gentler (whoever next edits `engine.js`; not asserted).
00f-b. ~~verify-pilgrimage does not check the hand-written keys in museum.html / pilgrimage.html~~ built 21:18 → #285.
0e. **Rest of the old 0c list** (each small; any run; what is left needs a headset or is "whoever next edits"): ~~The site's own page never pauses its sound when the tab is
   hidden~~ built 17:47 → #281. From #262: ~~the held-dark doorway path is thinly tested~~ built 03:27 → #287; ~~the arch's "pyramid not
   live" fallback is untested~~ built 23:29 → #286; the stand rule's frame time needs a headset. xr-portal-check's Wing II bulb negative control
   fails now and then (harness timing, inferred): whoever next edits it, hold everything else still.
   ~~From #275 review: in both inspectors the two Vault links run together as plain text~~ built 18:32 → #282.
   From #277 review: A2 tests only the last running read, so a cut to silence would pass as a fade (true before
   #277 too); whoever next edits it, check one read part-way down. From #277: once, at ~16 fps, xr-site-check b2 saw a height change at veil 0.546 (not the dip's darkest); passed in two
   real runs. Inferred: a long frame step lands the change before the peak. Whoever next edits `engine.js`.
   #272 review advisories (whoever next edits `engine.js`): ~~(a) the duck reach test samples through walls~~ built 20:29 → #284; (b) leaning into a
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
- **Approved VR merges stuck (told 12-27 11:11; told again 14:11, no merge after the build loop's 11:45 and 13:15 runs):** the build loop's push of the re-synced #281→#287 stack was refused by the session's
  approval check at 06:42. **Update 12:11:** the build loop's run 11:45 pushed the re-synced #281–#285, so it is moving again (no merge
  yet). If a merge lands, this item closes; if the stack stalls again, Carter's options stay: allow it in the build loop task's approval
  setting, or have a live session do the push and merges.
- ~~#285 merge yes?~~ answered 12-27 ~04:45: "a", yes to #285, #286, #287 (`decisions-2026-12-27-carter-a-vr-285-286-287-merge-yes.md`); the build loop merges it after #284.
- ~~#287 merge yes?~~ answered 12-27 ~04:45: "a", yes to #285, #286, #287 (`decisions-2026-12-27-carter-a-vr-285-286-287-merge-yes.md`); the build loop merges it after #284.
- ~~#286 merge yes?~~ answered 12-27 ~04:45: "a", yes to #285, #286, #287 (`decisions-2026-12-27-carter-a-vr-285-286-287-merge-yes.md`); the build loop merges it after #284.
- ~~#283 merge yes?~~ answered 12-26 ~22:36: yes (`approval-merge-276-and-vr-281-284-2026-12-26.md`); the build loop merges it.
- ~~#284 merge yes?~~ answered 12-26 ~22:36: yes (`approval-merge-276-and-vr-281-284-2026-12-26.md`); the build loop merges it.
- ~~#282 merge yes?~~ answered 12-26 ~22:36: yes (`approval-merge-276-and-vr-281-284-2026-12-26.md`); the build loop merges it.
- ~~#281 merge yes?~~ answered 12-26 ~22:36: yes (`approval-merge-276-and-vr-281-284-2026-12-26.md`); the build loop merges it.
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
