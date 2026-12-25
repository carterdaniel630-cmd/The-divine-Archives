# VR loop STATUS (overwritten every run)

**As of:** 2026-12-25 ~19:35 UTC. VR run 18:46 (chained after 18:13): **build batch of 2.** **#260 F1 fixed** at `b8b0f6a3`
(report only). **D-C (b) built: #261** `loop/vr-hosted-engine` `50208d2a`, the Pilgrimage engine's hosted mode on the museum's
renderer, flat, test hook only; all checks pass. Merged nothing. Reply `replies/vr/2026-12-25-1846-hosted-engine-261.md`.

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
- (Build loop 18:43 re-synced #250 → #253 → #257 onto `main` `360ddaf4` and stacked them: `replies/2026-12-25-1843-loop-review-259-258-resync-vr.md`; heads below are the reviewed ones.)
- **#257** `loop/vr-lod-drop` `b11a465a`: a dropped wing's door-sign `LOD` entries go with it (Next 5). Independent review VR run 15:52:
  **would pass, 0 findings** (review-log `5508abeb`, `reviews/2026-12-25-loop-vr-lod-drop-257.md`); GitHub 7/7 green incl. Lighthouse.
  In MERGEABLE, VR per item. **Carter's per-item merge yes 12-25 ~16:20** (after #250, #253); the build loop merges it. Re-sync after #250/#253: the `museum.html` version line only, take the highest.
- **#250** `loop/vr-walker-cull` `2165bb10`: reviewed twice, **0 findings**. **Carter's per-item merge yes 12-25 15:27** (2.a); the build
  loop (never this loop) re-syncs onto `main` and merges it on green.
- **#253** `loop/vr-swarm-prime` `e4638f1f` (PR based on `loop/vr-walker-cull`): independent review 08:11 would pass, 0 findings
  (review-log `a19b813c`, `reviews/2026-12-25-loop-vr-swarm-prime-253.md`); GitHub green incl. Lighthouse. In MERGEABLE, VR per item.
  **Carter's per-item merge yes 12-25 15:27**, after #250; the build loop merges it.

- **#254** `loop/vr-floor-height` `938c57fb` (PR based on `loop/vr-swarm-prime`): D-C (a). Fresh independent review VR run 18:13:
  would pass, 0 findings (review-log `36ed4dfd`). **Carter's per-item merge yes 12-25 ~18:49** (after #250 → #253;
  `decisions-2026-12-25-carter-yes-254-merge.md`); the build loop merges it (re-sync, cache-key lines only: take the highest).

- **#260** `loop/vr-spine-ground` **`b8b0f6a3`**: Next 7. Review 18:13 F1 (audit report only) **fixed VR run 18:46**: the "one mesh
  costs 138k vs 119k at 180°" sentence corrected, the head figures at 135/180/225/270° starred with the review's re-measured
  figures. No site file. **Needs a fresh review by a run that did not fix it** (this run fixed it). GitHub was 6/6 on `2939c456`.

- **#261** `loop/vr-hosted-engine` `50208d2a` (PR based on `loop/vr-floor-height` `938c57fb`): **D-C (b)**. `engine.js` `host()` /
  `stop()`: a site runs on the host page's renderer (one canvas), its own listeners removed and GPU memory freed on stop; `app.js`
  `visitSite`/`leaveSite` (test hook `__MU.visitSite` only; no visitor can open it). Built 18:46, checks all pass (new
  `tools/hosted-site-check.js` 61 ok, with a negative control). **Needs an independent review**; then Carter's per-item yes after
  #254. Re-sync after #254 merges (`app.js` key v=94 and engine key v=11 lines: take the highest).

## Next (in order; Carter's 12-25 VR order: #243 → D-B → D-C → rest)
0. **Review batch (next run):** #260 at `b8b0f6a3` (the F1 fix, `audits/` only) and **#261** at `50208d2a` (D-C (b), shared
   museum code: `engine.js`, `app.js`). Both by a run that wrote none of them (this 18:46 run wrote both fixes/builds).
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
   VR page is NEEDS CARTER at review. (a) built 13:11 as **#254** (merge yes 18:49). (b) built 18:46 as **#261** (review owed). **Next build: D-C (c)**, after #261
   passes review: in the headset, walking into the golden arch calls `visitSite("great-pyramid")` with the XR session kept;
   the engine needs the XR rig (camera under the session, `xr-move.js` on the site's regions via a floor-height function,
   per the #254 groundwork), and the exit portal hands back. Open for (c): sound (the museum's is muted, the site has none
   hosted), info cards in the headset, the museum's own portal re-firing on return (`P.fired`). A holy site's new VR page
   is NEEDS CARTER at review (12-12): ask at (c)'s review. Branch (c) from `loop/vr-hosted-engine`.
4. Bunni in ch03 bigger: only if Carter wants (#242 follow-up).
5. ~~Heap creep~~ found and fixed 15:11: **#257** (door-sign `LOD` entries kept each dropped wing alive). The "wing title and plate
   canvas textures seen alive twice after a rebuild" are very likely the same retention (inferred, not re-traced). After #257 merges,
   re-try `ground-check.js` at 960 px in one browser: if it still runs out of memory, the cause is elsewhere (renderer-side).
6. ~~Walking animals' culling bounds~~ built: #250.
7. ~~Cut the Spine's ground into ~10 m pieces~~ built: **#260**, reviewed 18:13 (F1, see 0). Looking along the Spine is still
   over (368k, mostly plants): fewer far plants would be a look question for Carter (not asked yet).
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
