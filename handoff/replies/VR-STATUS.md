# VR loop STATUS (overwritten every run)

**As of:** 2026-12-26 ~01:05 UTC. VR run 00:40 (scheduled): **a batch of one.** Built **#264** `loop/vr-trace-108` `7a2790c9`: a
trace, no site change: **"108" is the flames** (`style.js` `flames()`, 956 quads, one draw per eye, 0.6% of the corridor's worst
view; recommendation: no change). 9/0/0 --build, 19/19, 51/51, both tools 0 script errors. Merged nothing. Reply
`replies/vr/2026-12-26-0040-trace-108.md`. **Next: review #264, then the D-C (c) follow-ups (Carter's 12-26 yes). Chained.**

## Done
- LIVE on `main` `cc61294e` (2026-12-25 23:47, build loop): **#254** teleport and stick walking on floors that slope and stack (D-C (a)).
- LIVE on `main` `99e2840b` (2026-12-25 ~03:40): **#243** fish, birds, insects and fireflies culled on their own bounds (Carter's yes 12-25).
- LIVE on `main` `41130ed4` (2026-12-21 ~01:00): **#242** brook and pond beds dug deeper, fish at natural sizes (Carter's "b").
- LIVE on `main` `0dbd71f9` (2026-12-20 ~20:52): **#237** ground at your feet in all nine Age corridors (D-A).
- LIVE on `main` `d00be46f` (2026-12-20 07:21): **#234** plant culling bound includes the parting drop (audit fix 3, class (b)).
- LIVE on `main` `984560ab` (2026-12-19): **#212** animals not see-through, **#213** fish in the water, **#210** floors match
  Egypt (Spine, hall, ch03 marsh), **#224** hold/turn/zoom a relic copy (D-B), **#228** plants and stones culled on their bounds.
- LIVE earlier: #217 + #214 (sky from the plaque); #209, #202, #201, #191, #190, #189, #188, #187, #185, #183, #182, #181,
  the living-ground stack, #166.

## In progress
- **#264** `loop/vr-trace-108` `7a2790c9` (from `main` `cc61294e`): Next 8 trace, `audits/vr-draw-ledger/` only, no site change.
  Built VR run 00:40. **Review owed** (a run that wrote none of it), then Carter's per-item yes.
- **#263** `loop/vr-entry-check-lift` `6406cbb1` (from `main` `cc61294e`): the lift line in `xr-entry-check.js` reads the phase
  in the same page call as the frame count. Harness only. Built VR run 00:10; **independent review VR run 00:31: would pass, 0 findings**
  (review-log `f1005679`, `reviews/2026-12-26-loop-vr-entry-check-lift-263.md`); GitHub 4/4 green. In MERGEABLE, VR per item.
  **Waits for Carter's per-item yes** (Needs Carter).
- (Build loop 18:43 re-synced #250 → #253 → #257 onto `main` `360ddaf4` and stacked them: `replies/2026-12-25-1843-loop-review-259-258-resync-vr.md`; heads below are the reviewed ones.)
- **#257** `loop/vr-lod-drop` `b11a465a`: a dropped wing's door-sign `LOD` entries go with it (Next 5). Independent review VR run 15:52:
  **would pass, 0 findings** (review-log `5508abeb`, `reviews/2026-12-25-loop-vr-lod-drop-257.md`); GitHub 7/7 green incl. Lighthouse.
  In MERGEABLE, VR per item. **Carter's per-item merge yes 12-25 ~16:20** (after #250, #253); the build loop merges it. Re-sync after #250/#253: the `museum.html` version line only, take the highest.
- **#250** `loop/vr-walker-cull` `2165bb10`: reviewed twice, **0 findings**. **Carter's per-item merge yes 12-25 15:27** (2.a); the build
  loop (never this loop) re-syncs onto `main` and merges it on green.
- **#253** `loop/vr-swarm-prime` `e4638f1f` (PR based on `loop/vr-walker-cull`): independent review 08:11 would pass, 0 findings
  (review-log `a19b813c`, `reviews/2026-12-25-loop-vr-swarm-prime-253.md`); GitHub green incl. Lighthouse. In MERGEABLE, VR per item.
  **Carter's per-item merge yes 12-25 15:27**, after #250; the build loop merges it.

- **#260** `loop/vr-spine-ground` `b8b0f6a3`: Next 7. Fresh independent review VR run 19:24: **would pass, 0 findings** (review-log
  `23db74fa`, `reviews/2026-12-25-loop-vr-spine-ground-260.md`); GitHub 6/6 green incl. Lighthouse. In MERGEABLE, VR per item.
  **Carter's per-item merge yes 12-25 ~19:50** ("a", after #250 → #253 → #257 → #254; `decisions-2026-12-25-carter-a-260-merge-yes.md`); the build loop re-syncs it onto `main` (base `7c5063fb`) and merges on green.

- **#262** `loop/vr-site-handoff` **`92e839c2`** (PR based on `loop/vr-hosted-engine` `15f6bad9`): **D-C (c)**, built VR run 20:50.
  Review 21:34: F1 (fixed 23:11). **Fresh independent review VR run 23:36: would pass, 0 open findings** (review-log `25e82dc8`,
  `reviews/2026-12-26-loop-vr-site-handoff-262-r2.md`); GitHub 8/8 green incl. Lighthouse. In MERGEABLE, VR per item.
  **Carter's per-item merge yes 12-26 ~00:40** (after #261), and yes to the Great Pyramid in the headset (`decisions-2026-12-26-carter-yes-262-merge-pyramid-vr.md`); the build loop merges it. Later re-syncs:
  cache-key lines only, take the highest.

- **#261** `loop/vr-hosted-engine` **`ecedb345`** (PR based on `loop/vr-floor-height` `938c57fb`): **D-C (b)**. Review 19:24 at
  `50208d2a`: F1; fixed 19:52 (`ecedb345`). **Fresh independent review VR run 20:18: would pass, 0 findings** (review-log
  `54b7c4b0`, `reviews/2026-12-25-loop-vr-hosted-engine-261-r2.md`); GitHub 8/8 green incl. Lighthouse. In MERGEABLE, VR per item.
  **Carter's per-item merge yes 12-25 ~21:00** ("a", after #254; `decisions-2026-12-25-carter-a-261-merge-yes.md`); the build loop merges it. Re-sync after #254 merges (`app.js` key v=95 and engine key v=12
  lines: take the highest). Advisories for (c): `engine.js` ctx `infoById` should read `st.site` (only an async site build can
  hit it); the "uncached materials" comment is loose (`stone.js` caches too; harmless).

## Next (in order; Carter's 12-25 VR order: #243 → D-B → D-C → rest)
0. **Now: review #264** (the "108" trace; review batch first). Then the D-C (c) follow-ups, now buildable (Carter's yes to the
   Great Pyramid in VR, 12-26, `decisions-2026-12-26-carter-1a-2a-263-262-merge-yes.md`), each its own PR built on #262's branch
   `loop/vr-site-handoff`, highest value first: (i) info cards in the headset; (ii) sound during a visit; (iii) the lowered view
   in low passages (comfort, for his headset check). They share `app.js`/XR code: one per batch unless they touch different
   files. Advisories (held-dark doorway path thinly tested; the arch's "pyramid not live" fallback untested;
   stand-rule frame time needs a headset). xr-portal-check's Wing II bulb negative control failed once in two runs at 23:36 (draw
   calls +2; harness timing, inferred): whoever next edits it, hold everything else still.
0c. ~~Re-try `ground-check.js` at 960 px in one browser~~ done 00:10: whole list, all three widths, one browser, all passed (317 ok), peak ~2.3 GB.
0a. ~~Fresh review of #262 at `92e839c2`~~ done 23:36: would pass, 0 open findings.
0b. ~~Review #262~~ done 21:34 (F1); ~~fix #262 F1~~ done 23:11 (`92e839c2`). ~~Review #261's F1 fix~~ done 20:18: would pass, 0 findings. ~~Fix #261 F1~~ done 19:52. ~~Review #260~~ done 19:24.
   ~~Build D-C (c)~~ built 20:50 as **#262**.
1. ~~Harness fix in `xr-entry-check.js`~~ built 00:10 as **#263** (reviewed 00:31, would pass). ~~Review #253~~ done 08:11 (would pass, 0 findings). The "a copy is lifted" line's earlier 2-in-21 failures: harness timing (the
   read can land on frame 7 of a 6-frame lift; `xr-grab.js` untouched), 0 in 20 here.
2. **D-B photos (12-21 "a"):** blocked in scheduled runs: `commons.wikimedia.org` (wiki pages and the API) fails for the page
   reader and the shell has no network, so no licence can be confirmed by opening its page. The 11 candidate files are in
   `replies/vr/2026-12-25-0311-bulb-cull-244.md`. Needs a session that can open Commons (a browser); then copy each image small
   (WebP) into the site with credit and licence on the card, logged in each object's source log. Never on search results alone.
3. **D-C (build yes, 12-12): the Great Pyramid of Khufu** (live, no (S)/(R) label, in ch02 Egypt; plan in
   `replies/vr/2026-12-25-0415-walker-cull-250.md`). In order, one PR each: (a) `xr-move.js` teleport and stick walking on a
   floor-height function (the pyramid's floors slope and stack), museum unchanged; (b) `engine.js` hosted mode inside the
   museum page, flat first; (c) the golden arch in the headset hands the session to the site and back. Changes `app.js`/shared
   XR code: not in the same batch as another museum item, and not while #250 is unmerged unless built on it. A holy site's new
   VR page is NEEDS CARTER at review. (a) built 13:11 as **#254** (merge yes 18:49). (b) built 18:46 as **#261** (F1 fixed 19:52 `ecedb345`; fresh review 20:18 would pass, 0). **(c) built 20:50 as #262** (review owed): in the headset, walking into the golden arch calls `visitSite("great-pyramid")` with the XR session kept;
   the engine needs the XR rig (camera under the session, `xr-move.js` on the site's regions via a floor-height function,
   per the #254 groundwork), and the exit portal hands back. Fold in #261's advisory: ctx `infoById` reads `st.site`. Open for (c): sound (the museum's is muted, the site has none
   hosted), info cards in the headset, the museum's own portal re-firing on return (`P.fired`). A holy site's new VR page
   is NEEDS CARTER at review (12-12): ask at (c)'s review. Branch (c) from `loop/vr-hosted-engine`.
4. Bunni in ch03 bigger: only if Carter wants (#242 follow-up).
5. ~~Heap creep~~ found and fixed 15:11: **#257** (door-sign `LOD` entries kept each dropped wing alive). The "wing title and plate
   canvas textures seen alive twice after a rebuild" are very likely the same retention (inferred, not re-traced). After #257 merges,
   re-tried 00:10: `ground-check.js` whole list at 960/390/360 px in one browser passes, peak ~2.3 GB. Closed.
6. ~~Walking animals' culling bounds~~ built: #250.
7. ~~Cut the Spine's ground into ~10 m pieces~~ built: **#260**, reviewed 18:13 (F1, see 0). Looking along the Spine is still
   over (368k, mostly plants): fewer far plants would be a look question for Carter (not asked yet).
8. ~~"108"~~ identified 00:40 as **#264**: the flames (`style.js` `flames()`); no change recommended. ("109", the bulbs, is #244.)
9. Readings, later steps; day and weather, later steps; more creatures (each needs a source first).
- Open from #209: dado band with no polygon offset; only if Carter still sees walls shimmer.
- `tools/ground-check.js` runs whole in one browser again since #257 (00:10, ~4 min, peak ~2.3 GB).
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
