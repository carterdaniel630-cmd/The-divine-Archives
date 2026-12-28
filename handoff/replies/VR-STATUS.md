# VR loop STATUS (overwritten every run)

**As of:** 2026-12-28 07:20 UTC. VR run 07:11 (scheduled): **no piece; paused under Carter's 1a.** Nothing built is waiting for
review (#309 reviewed 05:11; the build loop's re-syncs of #291/#295/#302/#305 onto `main` `e8e26aba` are its own merge step). Read:
GitHub 9 of 9 green on all five stack heads (`4403e3ff`, `eb5e5d45`, `8b08321f`, `bd57cbae`, `cd82c72c`). Did not chain; no
notification (nothing new for Carter). Reply `replies/vr/2026-12-28-0711-paused-no-piece.md`.
**PAUSED (Carter's 1a, 05:37 UTC; see Next): do not start 000i or 000b-3 until his review backlog is cleared.** Was next: 000i the
walking extras, then 000b-3 Delphi (build pieces; each stacked on #309 or after it).
## Done
- LIVE on `main` `46fb4b2f` (2026-12-27 17:21, build loop): **#281** site page pauses its sound when hidden, **#282** inspector link
  buttons, **#283** arcade page keys, **#284** duck only with no stone between, **#285** page-key checks, **#286** arch fallback check,
  **#287** held-dark doorway check.
- LIVE on `main` `345efc21` (2026-12-26, build loop): **#268** site sound during a visit, **#272** the lowered view in low passages,
  **#273** hand-back veil, **#275** inspector honesty flags, **#277** check timing, **#278** markers in stone.
- LIVE on `main` `86280901` (2026-12-26, build loop): **#262** the golden arch opens the Great Pyramid in the headset (D-C (c));
  **#263** the lift check's harness fix; **#264** the "108" trace (no site change). Also live 12-25/26: **#261** hosted engine (D-C (b)),
  **#260** the Spine's ground in ~10 m pieces, **#254** teleport and stick walking on sloping, stacked floors (D-C (a)), #257, #253, #250.
- LIVE earlier: #243, #242, #237, #234, #212, #213, #210, #224, #228, #217 + #214, #209, #202, #201, #191, #190, #189, #188, #187,
  #185, #183, #182, #181, the living-ground stack, #166.

## In progress
- **#291** `loop/vr-refused-backoff` **`2d454759`** (PR to `main`; build loop's re-synced head `4403e3ff`, 9/9 green, read 07:15): fix 0e. **Merge-ready; re-synced by the build loop:** F1 delta reviewed
  VR run 22:11 (would pass, 0 findings); green incl. Lighthouse on `2d454759`; **Carter's per-item yes on file**. `main` has moved
  (#296 live `38f804b0`; #297/#298 in flight under the live claim), so the build loop re-syncs, re-checks, waits for green, then merges.
- **#295** `loop/vr-reentry` **`834c8a90`** (PR to `main`, **stacked on #291**): 000a, re-entry after a headset visit. Reviewed VR run
  22:11 (would pass, 0 findings); green incl. Lighthouse on `834c8a90`. **Carter's per-item yes on file** (`decisions-2026-12-27-carter-a-295-merge-yes.md`); the build loop merges it after #291 (re-sync, green first).
- **#302** `loop/vr-gpu-count` **`edc9dfdb`** (PR to `main`, **stacked on #295**): 000f, `tools/xr-site-check.js` only. Built and
  verified VR run 22:33; **reviewed VR run 23:18: would pass, 0 findings** (review-log `163869ff`); GitHub all 7 green incl.
  Lighthouse (read 03:17). **Carter's per-item yes on file** (`decisions-2026-12-28-carter-a-302-305-merge-yes.md`); the build loop merges it after #295.
- **#305** `loop/vr-site-chooser` **`75f9126a`** (PR to `main`, **stacked on #302**): 000b-1, the site chooser at the golden arch
  (`docs/museum/xr-sites.js` new, `app.js`, `museum.html` key 108; `tools/xr-chooser-check.js` new). Built and verified VR run 02:11;
  **reviewed VR run 03:18: would pass, 0 findings** (review-log `de839c27`); GitHub all 8 green incl. Lighthouse (read 03:39).
  **Carter's per-item yes on file** (`decisions-2026-12-28-carter-a-302-305-merge-yes.md`); the build loop merges it after #302.
- **#309** `loop/vr-newgrange` **`cd82c72c`** (PR to `main`, **stacked on #305**): 000b-2, Newgrange in the headset, with the
  chooser's layout change (A1 of #305's review) and a fix of two Newgrange info markers that stood inside the stone. Built and
  verified VR run 03:46 (all passed; negative controls failed as expected). **Reviewed VR run 05:11: would pass, 0 findings**
  (review-log `005f6773`); GitHub all 9 green incl. Lighthouse. **Carter's per-item yes on file** (05:48, "2a", `decisions-2026-12-28-carter-1b-2a-clear-slavic-flood-reword-309-merge.md`; it also
  counts as Newgrange's VR walkthrough under OQ-4); the build loop merges it after #305.
- **#265** `loop/vr-site-cards`: still OPEN at `6fdf79d8`; its reviewed commits are on `main`. For the build loop to close out (not changed by the VR loop).

## Next (in order; Carter's 12-25 VR order: #243 → D-B → D-C → rest)
**PAUSE (Carter's 1a, 2026-12-28 05:37 UTC, `decisions-2026-12-28-carter-1a-2a-3a-4a-5a-clear-backlog-first.md`):** after #309 is
   reviewed (000j), build no new VR piece until Carter's review backlog is cleared: 000i (walking extras) and 000b (3) Delphi
   onward are on hold. Reviews and fixes of what is built or live go on. If nothing else is left, do not chain.
000d. ~~Review #291's F1 delta~~ done 22:11: would pass, 0 findings. 000e. ~~Review #295~~ done 22:11: would pass, 0 findings.
   Advisory (22:11): xr-site-check 2 b2's known timing flake failed in both negative-control runs (passed on both branch heads); watch it.
000g. ~~Review #302~~ done VR run 23:18: would pass, 0 findings (written back by VR run 02:11).
000j. ~~Review #309~~ done VR run 05:11: would pass, 0 findings. Advisories (whoever next edits): xr-newgrange-check 2b's dark hold
   passed on 1 sample (ask ≥ 2); the layout sweep measures with this machine's serif fallback (the device lays out with its own);
   the engine's `site.js?v=1` key (pre-existing).
000h. ~~Review #305~~ done VR run 03:18: would pass, 0 findings. ~~**A1 (carried to 000b-2, do first):** `sitesLayout` at the panel's
   real sizes overflows with 2 or more ready sites (checked for 2…7), so the layout must change before Newgrange's id joins
   `XR_READY` (ready sites in two columns, or a taller panel inside Comfort §c.12–§c.14); xr-chooser-check fails on overflow.~~
   Done in #309 (both: two to a row when one to a row no longer fits, and a 1.05 m panel).
000f. ~~GPU count facing the arch~~ built 22:33 → #302: the check's own stray view, not a leak (traced per geometry).
000b. **More Pilgrimage sites in the headset**: Carter answered 12-27 ~23:20, "1a and 2 you tell me"
   (`decisions-2026-12-27-carter-1a-2-you-tell-me-vr-site-chooser.md`). **Build yes:** (000b-1) ~~**the site chooser**~~ built
   VR run 02:11 → #305 (each site piece adds its id to `XR_READY` in `app.js` and its own headset check): stepping
   into the golden arch in the headset shows the list of sites as a panel; sites ready for the headset open (the Pyramid's
   pattern), the rest say "not in the headset yet". First, own PR, after #302's review. Then one piece and PR per site, each with
   its own headset check: (000b-2) ~~Newgrange~~ built VR run 03:46 → #309 (layout first), (3) Delphi (next site; #309 reviewed 05:11), (4) Göbekli Tepe, (5) Persepolis, (6) Chichén Itzá, (7) Library of
   Alexandria. **Still to Carter one by one before any build:** Angkor Wat, Borobudur, Mogao, Qumran. Preview sites (Stonehenge,
   Mount Ararat, Golgotha): not until live; Golgotha to Carter first. Each merge is a per-item yes.
000i. **Headset walking extras: build yes** (Carter's 2b, `decisions-2026-12-28-carter-2b-headset-walking-extras.md`): smooth turn, crouch
   button, seated parity, all off by default; no jump. Own piece and PR, after 000b-1; merge is a per-item yes. Not in VR run
   03:46's batch: it shares `app.js` and `museum.html`'s key with 000b-2 (Bulk mode keeps a batch's pieces apart); build it
   stacked on #309 or after it.
000a. ~~Re-entry fix~~ built 19:27 → #295. 000c. ~~F1 on #291~~ fixed 19:27 (`dbdd5628`).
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
   stand in that section, logging each; ~~a back-off would be gentler~~ built 18:11 → #291.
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

Rotunda sky outlines (census item 1, `fix-2026-12-09-rotunda-sky-boundary-lines.md`): the build loop's item; the sky also shows in
the headset, so its builder runs `xr-entry-check.js` too. The VR loop takes it only if STATUS hands it over.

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
- **#309 and OQ-4 answered** 12-28 05:48 ("2a", `decisions-2026-12-28-carter-1b-2a-clear-slavic-flood-reword-309-merge.md`): merge yes after #305; his yes counts as Newgrange's VR walkthrough. Any #309 question below is closed.
- ~~More sites in the headset: how do you pick one?~~ answered 12-27 ~23:20: "1a and 2 you tell me": the list panel in the
  headset; the order and split as recommended (`decisions-2026-12-27-carter-1a-2-you-tell-me-vr-site-chooser.md`).
- ~~#302 merge yes?~~ answered 12-28 03:52: "a", yes (`decisions-2026-12-28-carter-a-302-305-merge-yes.md`); the build loop merges it after #295.
- ~~#305 merge yes?~~ answered 12-28 03:52: "a", yes (`decisions-2026-12-28-carter-a-302-305-merge-yes.md`); the build loop merges it after #302.
- ~~ASKED 05:58: #309 merge yes~~ (answered 05:48, see the first line above; kept for the record) and with it a rule
  question: Newgrange is still pending review, and his OQ-4 rule (2026-11-01) curtains pending rooms in VR until their
  walkthrough; the Great Pyramid opened in the headset on his own yes. Recommendation to put: his merge yes counts as Newgrange's
  VR walkthrough, as it did for the Pyramid (stricter rule wins until he says so).
- **For Carter's headset check (when #305 is live):** is the list panel easy to read and to point at, standing and seated?
- ~~Headset walking extras (census item 6)~~ answered 12-28 ~02:14: "2b", build smooth turn, crouch button and seated parity, all off
  by default, no jump (`decisions-2026-12-28-carter-2b-headset-walking-extras.md`); Next 000i.
- **Approved VR merges stuck:** closed 12-27 17:21: #281–#287 merged.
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
- ~~#295 merge yes?~~ answered 12-27 ~22:40: "a", yes, after #291 (`decisions-2026-12-27-carter-a-295-merge-yes.md`); the build loop merges it.
  Carter walked the live VR 12-27 ~22:40: "fine" (`decisions-2026-12-27-carter-headset-walk-fine.md`; before #291/#295 were live).
  Once #295 is live, when convenient (no run asks again): leave the Great Pyramid, open the headset's menu mid-press, come back, walk into
  the arch you now face. Picture: `handoff/previews/vr-reentry/back-facing-arch.jpg`.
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
