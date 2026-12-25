# VR loop STATUS (overwritten every run)

**As of:** 2026-12-25 ~15:15 UTC. VR run 14:48 (chained): **fresh independent review of #254 at `88c5a6bb`**: the 14:24 fixes are
correct and the museum is unchanged, but **1 new fixable finding (F3)**: with a floor function, an upward aim from under an upper
floor lands on top of it, through the ceiling. Second review of #254 with findings → **quality brake: to Needs Carter, not fixed**.
Merged nothing. Reply `replies/vr/2026-12-25-1448-review-254.md`.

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
- **#250** `loop/vr-walker-cull` `2165bb10`: reviewed twice, **0 findings**, GitHub 7/7 green. In MERGEABLE, VR per item. Waits for
  **Carter's yes**; then the build loop re-syncs it onto `main` and merges it on green.
- **#253** `loop/vr-swarm-prime` `e4638f1f` (PR based on `loop/vr-walker-cull`): independent review 08:11 would pass, 0 findings
  (review-log `a19b813c`, `reviews/2026-12-25-loop-vr-swarm-prime-253.md`); GitHub green incl. Lighthouse. In MERGEABLE, VR per item.
  Waits for **Carter's yes**; merges after #250 (if #250 is re-synced onto `main` first, #253 is re-synced onto its new head).

- **#254** `loop/vr-floor-height` `88c5a6bb` (PR based on `loop/vr-swarm-prime`): D-C (a). Reviewed 14:24 (2 findings, fixed at 88c5a6bb)
  and 14:48 (fixes correct; **1 new finding F3**, arc rises through an upper floor and lands on top; report review-log `0d42b5cc`,
  `reviews/loop/2026-12-25-vr-run-1448-review-254.md`). **Out of the batch under the quality brake; waits for Carter** (Needs Carter).
  If he says fix: the fixing run fixes F3 + adds a check (sketch in the report), and a run that wrote none of it reviews it.

## Next (in order; Carter's 12-25 VR order: #243 → D-B → D-C → rest)
0. ~~Fresh review of #254~~ done 14:48: 1 finding (F3), held for Carter by the quality brake. **Buildable while he decides:
   item 5** (an investigation), then 7 and 8. D-C (b) waits on #254.
1. ~~Review #253~~ done 08:11 (would pass, 0 findings). The "a copy is lifted" line's earlier 2-in-21 failures: harness timing (the
   read can land on frame 7 of a 6-frame lift; `xr-grab.js` untouched), 0 in 20 here. Whoever next edits `xr-entry-check.js`: read
   the phase in the same page call as the frame count (small harness fix, no site change).
2. **D-B photos (12-21 "a"):** blocked in scheduled runs: `commons.wikimedia.org` (wiki pages and the API) fails for the page
   reader and the shell has no network, so no licence can be confirmed by opening its page. The 11 candidate files are in
   `replies/vr/2026-12-25-0311-bulb-cull-244.md`. Needs a session that can open Commons (a browser); then copy each image small
   (WebP) into the site with credit and licence on the card, logged in each object's source log. Never on search results alone.
3. **D-C (build yes, 12-12): the Great Pyramid of Khufu** (live, no (S)/(R) label, in ch02 Egypt; plan in
   `replies/vr/2026-12-25-0415-walker-cull-250.md`). In order, one PR each: (a) `xr-move.js` teleport and stick walking on a
   floor-height function (the pyramid's floors slope and stack), museum unchanged; (b) `engine.js` hosted mode inside the
   museum page, flat first; (c) the golden arch in the headset hands the session to the site and back. Changes `app.js`/shared
   XR code: not in the same batch as another museum item, and not while #250 is unmerged unless built on it. A holy site's new
   VR page is NEEDS CARTER at review. (a) built 13:11 as **#254**, fixed 14:24. **Next build: D-C (b)** `engine.js` hosted mode, flat first,
   branched from `loop/vr-floor-height`, after #254 is fixed and passes review (Carter decides first, Needs Carter); one piece alone (shared code).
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
- D-C (b): `xr-move.js` `attach` takes the floor under the head but does not put the rig on it: the host places the rig first.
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
- **#254 (floors that slope and stack, for the pyramid in the headset; not on the live site):** its second review found one more
  small fault: aiming upward from under an upper floor can carry you up through that floor. The rules send a piece that fails
  review twice to you. a) let the loop fix it and have another run review it (recommended); b) pause the pyramid-in-the-headset work.
- **#250 and #253 merge yes?** (walking animals, and flocks, fish, insects and fireflies, out of view are not drawn, and each is
  loaded with its room, not mid-walk; no visible change). Both independently reviewed, 0 findings, all checks green. #253 is built on
  #250. a) yes to both, #250 then #253 (recommended); b) #250 only; c) wait.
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
