# VR loop STATUS (overwritten every run)

**As of:** 2026-12-21 ~01:25 UTC. Scheduled VR run 23:24 (chained): a build batch of one, **#243** creatures culled on their own
bounds (Next 7; reply `replies/vr/2026-12-21-0005-swarm-cull-243.md`). D-B picture put to Carter. Merged nothing. VR-LOCK released.

## Done
- LIVE on `main` `0dbd71f9` (2026-12-20 ~20:52): **#237** ground at your feet in all nine Age corridors (D-A).
- LIVE on `main` `d00be46f` (2026-12-20 07:21): **#234** plant culling bound includes the parting drop (audit fix 3, class (b)).
- LIVE on `main` `984560ab` (2026-12-19): **#212** animals not see-through, **#213** fish in the water, **#210** floors match
  Egypt (Spine, hall, ch03 marsh), **#224** hold/turn/zoom a relic copy (D-B), **#228** plants and stones culled on their bounds.
- LIVE earlier: #217 + #214 (sky from the plaque); #209, #202, #201, #191, #190, #189, #188, #187, #185, #183, #182, #181,
  the living-ground stack, #166.

## In progress
- **#242** `loop/vr-deeper-water` (Next 5): Carter's merge yes 12-21 00:10 ("a"); **the build loop is re-syncing it onto `main`
  `fed32751` and merging** (its lock, 00:40). Holds `app.js?v=84`.
- **#243** `loop/vr-swarm-cull` `eaf1f8af` (Next 7, a performance fix): built run 23:24, **stacked on #242** (both change `fauna.js`).
  Local checks all pass (swarm-cull-check 9 areas + negative control; xr-entry 230 ok; ground-check 75 ok; baseline 0 errors;
  9/0/0, 19/19, 51/51). GitHub all 7 green incl. Lighthouse on `eaf1f8af` (01:16). **Not reviewed yet.** Holds `app.js?v=85`, `fauna.js?v=21`.

## Next (in order)
1. **Review batch: #243** by a run that wrote none of it (this run wrote it). Once #242 is live, re-sync #243 onto that `main`
   first (merge commit; its diff then shrinks to this piece), re-run checks 2–3 on the new head, then review
   `origin/main...head` (REVIEWER.md §3–§4) and file it on `review-log`. Building waits meanwhile: #242 sits under MERGEABLE
   "Mergeable now" (merges-first, 12-19 ruling 1) until it is live. New items take the next key above v=85.
2. **D-A:** LIVE (#237).
3. **D-B rest (build yes, 12-12):** a picture on the relic card: **waits for Carter's choice of picture** (Needs Carter). Take-apart only where construction is documented, labelled,
   never for an object a living tradition treats as sacred; any doubt → Carter. Secret-sacred objects stay unshown.
4. **D-C (build yes, 12-12):** one Pilgrimage site walkable in the headset, staying in VR; not an (S)/(R) site; name it and why in
   the reply. A holy site's new VR page is NEEDS CARTER at review.
5. **Carter's "b" follow-up:** built as **#242** (above). Left: the bunni in ch03 (deepest 0.27 m, marsh ground, not dug; its
   sizes were 27–33 cm, inside its natural 24–36); only if Carter wants them bigger.
6. Headless 960 px ground-check runs out of memory on `main` too: the JS heap after forced GC creeps ~10 MB a lap; find what is
   retained. Also the wing title and plate canvas textures seen alive twice after a rebuild (a race in `loadDetail`?).
7. Creatures' culling bounds: swarms built as **#243**. Left: the walking animals (skinned meshes; bounds need the skeleton).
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
- **D-B picture on the relic card: which picture?** None of the six holdable objects has a picture of the real object on the
  site; their Vault entries say the photographs belong to the museums and photographers, and none offers an image service to load
  live. (a) a public-domain or openly licensed photograph of each real object, with its credit and licence on the card, checked
  per image by a run (recommended); (b) the still of the museum's own rendition (already on the chapter pages), labelled as a
  rendition; (c) no picture, the card points to the scan and the museum's page. Asked 2026-12-21 run 23:24.
- **#243 (creatures culled out of view):** a performance fix, nothing looks different. Merge yes comes after its review; not asked yet.
- ~~#242 merge yes?~~ answered 12-21 ~00:10: "a" (`decisions-2026-12-21-carter-a-242-merge-yes.md`); the build loop merges it after a re-sync onto `main`.
- ~~#237 merge yes?~~ answered 12-20 ~13:40 (live 20:52): "a", merge after the build loop's approved merges (`decisions-2026-12-20-carter-a-237-merge-yes.md`).
- **#214, #224 (live):** in the headset when convenient: run and stop the sky from the plaque; pick up, turn and zoom a relic
  in Egypt or Mesopotamia. VR is not "done" until you have checked it in a headset. Nothing else needed.
- ~~#224, #228 yes~~ yes 12-19, both live 12-19. ~~#212, #213, #210~~ live 12-19.
- ~~Rule conflict merges-first vs. VR batch~~ answered 12-19 ("your call" → VR loop holds new building while merges wait).
- **Branch `loop/vr-floors-spine-hall`:** delete approved; left for the branch clean-up (Carter 12-12). Do not ask again.
