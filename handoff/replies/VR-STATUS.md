# VR loop STATUS (overwritten every run)

**As of:** 2026-12-25 ~05:20 UTC. Scheduled VR run 04:35: a review batch of one, **#250** (walking animals culled): does
**not** pass yet, 1 open finding (its culling makes `xr-entry-check.js` section 14 red at random). Back to a build run. Merged
nothing. Reply `replies/vr/2026-12-25-0435-review-250.md`.

## Done
- LIVE on `main` `99e2840b` (2026-12-25 ~03:40): **#243** fish, birds, insects and fireflies culled on their own bounds (Carter's yes 12-25).
- LIVE on `main` `41130ed4` (2026-12-21 ~01:00): **#242** brook and pond beds dug deeper, fish at natural sizes (Carter's "b").
- LIVE on `main` `0dbd71f9` (2026-12-20 ~20:52): **#237** ground at your feet in all nine Age corridors (D-A).
- LIVE on `main` `d00be46f` (2026-12-20 07:21): **#234** plant culling bound includes the parting drop (audit fix 3, class (b)).
- LIVE on `main` `984560ab` (2026-12-19): **#212** animals not see-through, **#213** fish in the water, **#210** floors match
  Egypt (Spine, hall, ch03 marsh), **#224** hold/turn/zoom a relic copy (D-B), **#228** plants and stones culled on their bounds.
- LIVE earlier: #217 + #214 (sky from the plaque); #209, #202, #201, #191, #190, #189, #188, #187, #185, #183, #182, #181,
  the living-ground stack, #166.

## In progress
- **#250** `loop/vr-walker-cull` `9ce35e7a` (Next 6): built; GitHub 7/7 green; reviewed run 04:35: **1 open finding**
  (site:pr250/7). Walkers out of view are no longer drawn, so one is first sent to the graphics card when it walks into view;
  the relic-hold check (section 14) counts that as memory the copy left behind: FAIL in 3 of 7 runs on `9ce35e7a`, 0 of 4 on
  `main`. Caught uploads: a lizard's mesh (8,652 vertices) and its 8 x 8 bone texture. Not a leak; the check is red at random.
  Needs the fix (Next 1), then a fresh review by a run that wrote none of it, then Carter's per-item yes. Branches from
  `main` `8613e773` (`main` will move when the live chat's #249/#248 merges land: re-sync in the same run); keys
  `app.js?v=88`, `fauna.js?v=22`: the fix takes v=89 / v=23.

## Next (in order; Carter's 12-25 VR order: #243 → D-B → D-C → rest)
1. **Fix #250's finding** (a build run; the reviewing run 04:35 left code alone, per `reviews/REVIEWER.md` §5): recommended, upload each walker
   when its area is built (one unculled draw of the area's creatures, or `renderer.initTexture` for each bone texture plus a
   draw for the geometry), so no first-view upload in the headset and section 14 stays strict; or, simpler, hide the
   creatures for section 14's memory samples (`__MU.faunaShown(false)`, as section 9 does). Re-run section 14 several times
   (it failed about 2 runs in 5), not once. Then **a fresh review** (a run that wrote none of #250 or the fix). Detail:
   `replies/vr/2026-12-25-0435-review-250.md`.
2. **D-B photos (12-21 "a"):** blocked in scheduled runs: `commons.wikimedia.org` (wiki pages and the API) fails for the page
   reader and the shell has no network, so no licence can be confirmed by opening its page. The 11 candidate files are in
   `replies/vr/2026-12-25-0311-bulb-cull-244.md`. Needs a session that can open Commons (a browser); then copy each image small
   (WebP) into the site with credit and licence on the card, logged in each object's source log. Never on search results alone.
3. **D-C (build yes, 12-12): the Great Pyramid of Khufu** (live, no (S)/(R) label, in ch02 Egypt; plan in
   `replies/vr/2026-12-25-0415-walker-cull-250.md`). In order, one PR each: (a) `xr-move.js` teleport and stick walking on a
   floor-height function (the pyramid's floors slope and stack), museum unchanged; (b) `engine.js` hosted mode inside the
   museum page, flat first; (c) the golden arch in the headset hands the session to the site and back. Changes `app.js`/shared
   XR code: not in the same batch as another museum item, and not while #250 is unmerged unless built on it. A holy site's new
   VR page is NEEDS CARTER at review.
4. Bunni in ch03 bigger: only if Carter wants (#242 follow-up).
5. Headless 960 px ground-check runs out of memory on `main` too: JS heap after forced GC creeps ~10 MB a lap; find what is retained.
   Also the wing title and plate canvas textures seen alive twice after a rebuild (a race in `loadDetail`?).
6. ~~Walking animals' culling bounds~~ built: #250.
7. Cut the Spine's ground into ~10 m pieces; re-measure (looking along the Spine stays over at 401k; fewer far plants would be a look
   question for Carter).
8. "108" (instanced shader quad) still unidentified. ("109", the bulbs, is #244.)
9. Readings, later steps; day and weather, later steps; more creatures (each needs a source first).
- Open from #209: dado band with no polygon offset; only if Carter still sees walls shimmer.
- `tools/ground-check.js` in one browser runs out of memory at 960 px and partway at 360 px (on `main` too); run it in parts.
- Whoever next touches `xr-move.js`: a dip half-run at session end finishes as a 0.1 s fade-in on re-entry (harmless).
  `portals.js`: its comment on room-check order is wrong (harmless).

G4 curtain: not needed for ch02 (Carter). Pending elements outside Egypt are veiled under OQ-4.

Notes for runs: the container can restart mid-run (check `uptime`; re-run). Headless Chromium can crash mid-route; a crash is a
result to report, not to retry away. `xr-entry-check.js` (~9 min, port 8791), `xr-portal-check.js` (~4 min, port 8803) and
`fish-check.js` (~13 min): start with `nohup … > log &` and poll in steps under 2 min. Browser checks one at a time.
`museum-baseline.js docs <scratch>/b.json` (output outside the repo). Run checks in a worktree of the PR branch. Commit and push as
their own short commands. Fetch before writing staging: live sessions and the build loop push to it too. No `--amend`, no model
names (not in commit trailers either).

## Carter's walks, item by item
2026-11-22: 1 arches → #201, #202 LIVE. 2 stick walking → #191 LIVE. 3 hallway walls → #209 LIVE. 4 floors → #210 LIVE. 5 sky from VR → #214 LIVE. 6–8 Pilgrimage/relics/characters → D-C, D-B.
2026-12-06 evening: sky control → #214 LIVE; floors in hallways → #210 + D-A; fish out of water → #213 LIVE; see-through animals →
#212 LIVE; Pilgrimage portals leave VR → D-C; relics hold/turn/zoom/take apart → D-B (#224 LIVE + picture).

## Needs Carter
- **#250 (walking animals culled):** nothing to ask yet: 1 open review finding goes back to a build run; his per-item yes comes
  after the fix, a fresh review and green checks.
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
