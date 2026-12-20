# VR loop STATUS (overwritten every run)

**As of:** 2026-12-20 ~20:15 UTC. Scheduled VR run 20:11: held under merges-first (12-19 ruling 1); nothing built, nothing to review.
#237 `6fb259ad` still 8/8 green and merges cleanly into `main` `51aefd54`. Still waiting to merge: #238 (Carter's yes; its push to
`main` was refused twice by the approval check at 16:53, and the build loop's 18:42 run left its LOCK without write-back), then
#237 (his yes). VR-LOCK released. History: `replies/vr/`.

## Done
- LIVE on `main` `d00be46f` (2026-12-20 07:21): **#234** plant culling bound includes the parting drop (audit fix 3, class (b)).
- LIVE on `main` `984560ab` (2026-12-19): **#212** animals not see-through, **#213** fish in the water, **#210** floors match
  Egypt (Spine, hall, ch03 marsh), **#224** hold/turn/zoom a relic copy (D-B), **#228** plants and stones culled on their bounds.
- LIVE earlier: #217 + #214 (sky from the plaque); #209, #202, #201, #191, #190, #189, #188, #187, #185, #183, #182, #181,
  the living-ground stack, #166.

## In progress
- **#237** `loop/vr-ground-corridors` `6fb259ad` (D-A): reviewed 0 findings (11:11); re-sync onto `d33818c6` by build loop 15:41,
  delta looks 0 by run 16:53 and VR run 17:11; GitHub 8/8 green incl. Lighthouse; xr-entry and ground-check (all areas) pass
  (VR run 17:11). **Carter's per-item yes 12-20 ~13:40** (`decisions-2026-12-20-carter-a-237-merge-yes.md`). Left at land time:
  merge main once #238 is live, green on that head, then the build loop lands it. #239 (build loop, v=83) conflicts with #237 in
  the `museum.html` key line only: whichever lands second re-syncs one line and gets a delta look.

## Next (in order)
1. **Hold (merges-first, 12-19 ruling 1):** no new VR building while approved work waits to merge (now #238, then #237, both with
   his yes; #239 after). Review and delta work goes on. When the mergeable list is empty, build a bulk
   batch from items 3-9 (up to 4, one branch, worktree and PR each, browser checks one at a time). Every item changes
   `museum.html`/`app.js` cache keys: take the next free key above the highest open one (#237 holds v=82).
2. **D-A:** built as #237; Carter's merge yes 12-20 (above); the build loop lands it.
3. **D-B rest (build yes, 12-12):** a picture on the relic card. Take-apart only where construction is documented, labelled,
   never for an object a living tradition treats as sacred; any doubt → Carter. Secret-sacred objects stay unshown.
4. **D-C (build yes, 12-12):** one Pilgrimage site walkable in the headset, staying in VR; not an (S)/(R) site; name it and why in
   the reply. A holy site's new VR page is NEEDS CARTER at review.
5. **Carter's "b" follow-up (build yes):** deepen the brook and pond beds where #213 shrank the fish (#213 live: ready). Check the
   bunni's size in ch03 (deepest 0.27 m).
6. Headless 960 px ground-check runs out of memory on `main` too: the JS heap after forced GC creeps ~10 MB a lap; find what is
   retained. Also the wing title and plate canvas textures seen alive twice after a rebuild (a race in `loadDetail`?).
7. Creatures' culling bounds (`fauna.js` swarms; #212/#213 now live, ready). Plant scatters: done in #228.
8. Cut the Spine's ground into ~10 m pieces; re-measure. With bounds on, the Spine is under the triangle line in 7 of 8 views;
   only looking along it stays over (401k), where everything is in view, so pieces alone may not fix it (fewer far plants would
   be a look question for Carter).
9. "109" is the lamp bulbs (`app.js:571`, 92 spheres, one mesh for the whole museum, drawn from the Spine though ch06 is not
   seen; 14.7k triangles both eyes): split per wing or cull with the portal set. "108" (instanced shader quad) still unidentified.
10. Readings, later steps; day and weather, later steps; more creatures (each needs a source first).
- Open from #209: dado band with no polygon offset; only if Carter still sees walls shimmer.
- `tools/ground-check.js` in one browser runs out of memory at 960 px and partway at 360 px (on `main` too); run it in parts until Next 6 (heap creep) is fixed.
- Whoever next touches `xr-move.js`: a dip half-run at session end finishes as a 0.1 s fade-in on re-entry (harmless).
  `portals.js`: its comment on room-check order is wrong (harmless).

G4 curtain: not needed for ch02 (Carter). Pending elements outside Egypt are veiled under OQ-4.

Notes for runs: the container can restart mid-run (check `uptime`; re-run). Headless Chromium can crash mid-route; a crash is a
result to report, not to retry away. `xr-entry-check.js` (~9 min, port 8791) and `fish-check.js` (~13 min): start with
`nohup … > log &` and poll in steps under 2 min. Browser checks one at a time. `museum-baseline.js docs <scratch>/b.json`
(output outside the repo). Run checks in a worktree of the PR branch (`staging/ready-line`'s `tools/` is older). Commit and
push as their own short commands (LOOP.md "Fewer refused steps"). Fetch before writing staging: live sessions and the build
loop push to it too. No `--amend`, no model names.

## Carter's walks, item by item
2026-11-22: 1 arches → #201, #202 LIVE. 2 stick walking → #191 LIVE. 3 hallway walls → #209 LIVE. 4 floors → #210 LIVE. 5 sky from VR → #214 LIVE. 6–8 Pilgrimage/relics/characters → D-C, D-B.
2026-12-06 evening: sky control → #214 LIVE; floors in hallways → #210 + D-A; fish out of water → #213 LIVE; see-through animals →
#212 LIVE; Pilgrimage portals leave VR → D-C; relics hold/turn/zoom/take apart → D-B (#224 LIVE + picture).

## Needs Carter
- ~~#237 merge yes?~~ answered 12-20 ~13:40: "a", merge after the build loop's approved merges (`decisions-2026-12-20-carter-a-237-merge-yes.md`).
- **#214, #224 (live):** in the headset when convenient: run and stop the sky from the plaque; pick up, turn and zoom a relic
  in Egypt or Mesopotamia. VR is not "done" until you have checked it in a headset. Nothing else needed.
- ~~#224, #228 yes~~ yes 12-19, both live 12-19. ~~#212, #213, #210~~ live 12-19.
- ~~Rule conflict merges-first vs. VR batch~~ answered 12-19 ("your call" → VR loop holds new building while merges wait).
- **Branch `loop/vr-floors-spine-hall`:** delete approved; left for the branch clean-up (Carter 12-12). Do not ask again.
