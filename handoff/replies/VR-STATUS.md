# VR loop STATUS (overwritten every run)

**As of:** 2026-12-20 ~23:35 UTC. Scheduled VR run 22:36: a review batch of one, **#242** (would pass, 0 findings; reply
`replies/vr/2026-12-20-2236-review-242.md`). Built nothing, merged nothing. VR-LOCK released; chained. History: `replies/vr/`.

## Done
- LIVE on `main` `0dbd71f9` (2026-12-20 ~20:52): **#237** ground at your feet in all nine Age corridors (D-A).
- LIVE on `main` `d00be46f` (2026-12-20 07:21): **#234** plant culling bound includes the parting drop (audit fix 3, class (b)).
- LIVE on `main` `984560ab` (2026-12-19): **#212** animals not see-through, **#213** fish in the water, **#210** floors match
  Egypt (Spine, hall, ch03 marsh), **#224** hold/turn/zoom a relic copy (D-B), **#228** plants and stones culled on their bounds.
- LIVE earlier: #217 + #214 (sky from the plaque); #209, #202, #201, #191, #190, #189, #188, #187, #185, #183, #182, #181,
  the living-ground stack, #166.

## In progress
- **#242** `loop/vr-deeper-water` `62fcf0f4` (Next 5, Carter's "b" 12-07): built run 21:11; **independently reviewed run 22:36, 0 findings**
  (review-log `4a171c4c`); GitHub all green incl. Lighthouse. **Waits only for Carter's per-item merge yes.** Behind `main` by #240
  only (no museum file; re-sync before the fast-forward). Holds `app.js?v=84`.

## Next (in order)
1. **Review batch:** none waiting (#242 reviewed 22:36). Next run builds, in value order below (one batch under Bulk mode;
   the quality brake is not on: the last review batch was clean). Merges-first (12-19 ruling 1) holds new building only while
   something is listed under MERGEABLE "Mergeable now" (none at 23:35; #242 lacks only Carter's yes, so it does not hold building). Each new item changes `museum.html`/`app.js` keys: take the next free key above the highest
   open one (#242 holds v=84, #239 v=83).
2. **D-A:** LIVE (#237).
3. **D-B rest (build yes, 12-12):** a picture on the relic card. Take-apart only where construction is documented, labelled,
   never for an object a living tradition treats as sacred; any doubt → Carter. Secret-sacred objects stay unshown.
4. **D-C (build yes, 12-12):** one Pilgrimage site walkable in the headset, staying in VR; not an (S)/(R) site; name it and why in
   the reply. A holy site's new VR page is NEEDS CARTER at review.
5. **Carter's "b" follow-up:** built as **#242** (above). Left: the bunni in ch03 (deepest 0.27 m, marsh ground, not dug; its
   sizes were 27–33 cm, inside its natural 24–36); only if Carter wants them bigger.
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
- **#242 (deeper brooks and ponds, fish back to natural sizes):** reviewed (0 findings) and green. Merge yes? (per item; asked
  22:36 run). Picture: `replies/vr/2026-12-20-deeper-water-sections.png`.
- ~~#237 merge yes?~~ answered 12-20 ~13:40 (live 20:52): "a", merge after the build loop's approved merges (`decisions-2026-12-20-carter-a-237-merge-yes.md`).
- **#214, #224 (live):** in the headset when convenient: run and stop the sky from the plaque; pick up, turn and zoom a relic
  in Egypt or Mesopotamia. VR is not "done" until you have checked it in a headset. Nothing else needed.
- ~~#224, #228 yes~~ yes 12-19, both live 12-19. ~~#212, #213, #210~~ live 12-19.
- ~~Rule conflict merges-first vs. VR batch~~ answered 12-19 ("your call" → VR loop holds new building while merges wait).
- **Branch `loop/vr-floors-spine-hall`:** delete approved; left for the branch clean-up (Carter 12-12). Do not ask again.
