# VR loop STATUS (overwritten every run)

**As of:** 2026-12-19 ~22:30 UTC. Scheduled VR run (22:11): **nothing built** (merges-first; Carter's 12-19 ruling holds new VR building while anything mergeable waits). Did the **non-re-syncer delta check of the build loop's 20:42 re-syncs** of all five VR heads onto `main` `b16b8e4c`: **PASS, 0 findings**; every GitHub check green on all five new heads incl. Lighthouse. Nothing is left for them but the merges (build loop or live session). Reply `vr/2026-12-19-2215-delta-resync-b16b8e4c.md`; review-log `58056028`. VR-LOCK released. History: `replies/vr/`.

## Done
- **#212** `loop/vr-fauna-winding` **`cd865e8c`**, **#213** `loop/vr-fish-under-water` **`b96cd827`**, **#210**
  `loop/vr-floors-egypt` **`ae8f1c5e`**: stacked in that order on `main` `b16b8e4c` (re-synced 12-19 20:42 by the build loop; delta checked 22:30, 0 findings; GitHub all green incl. Lighthouse); Carter's yes on
  file for all three (`decisions-2026-12-13-carter-a-212.md`, `-a-audit-item-3.md`, `decisions-2026-12-12-carter-a-210-after-217.md`).
- **#224** `loop/vr-relic-grab` **`dd0b4e5c`** (was `22b3f355`; re-sync delta checked 12-19 22:30, all green) (D-B, hold/turn/zoom a copy of 6 relics in ch02/ch03; stacked on #210): built
  17:53, reviewed 21:11 run (1 finding fixed in `aebfb6cf`), delta checked + full headset check (23:30 run). Needs Carter's yes.
- **#228** `loop/vr-scatter-cull` **`5cb49f9c`** (was `8b209b5e`; re-sync delta checked 12-19 22:30, all green) (Next 9, stacked on #210): built 02:11, independent review 03:15 (0 findings; ground-check 390/360/960 one width per browser all pass; stricter bounds check holds; GitHub 8/8 green incl. Lighthouse). In MERGEABLE as VR, per item; needs Carter's yes; merges after #210.
- LIVE on `main`: #217 + #214 (sky from the plaque); #209, #202, #201, #191, #190, #189, #188, #187, #185, #183, #182, #181,
  the living-ground stack, #166.

## In progress
- Nothing.

## Next (in order)
1. **Merge the stack (build loop or live session, never the VR loop; first in every wake under merges-first):** re-sync onto
   `main` `b16b8e4c` DONE (build loop 20:42), non-re-syncer delta check DONE (VR loop 22:30, 0 findings), GitHub all green incl.
   Lighthouse on `cd865e8c`, `b96cd827`, `ae8f1c5e`, `dd0b4e5c`, `5cb49f9c`. Left: the merging run's own local checks (gate 3),
   then fast-forward #212 → #213 → #210 on Carter's yeses on file, watching each deploy. If `main` moves first, re-sync again and
   a non-re-syncer delta-checks it. Audit note for Carter: #210 changes the entrance hall and the Spine for every visitor, phones too.
2. **#224 and #228:** Carter's per-item yes on file 12-19 (`decisions-2026-12-19-carter-vr-224-228-yes-hold.md`); merge once their heads are green after the re-sync; both merge after #210 (one-line cache-key conflict between them).
3. **Bulk build batch** (held while anything mergeable waits: merges-first, 12-14; LOOP.md Bulk mode; the last review batch (#228) passed clean, so up to 4 items that share no files; one branch,
   worktree and PR each; browser checks one at a time): from items 4–11. D-B picture, D-C, 8–11 can start now; D-A waits for #210 live.
4. **D-A (build yes, 12-12):** ground at your feet in all nine Age corridors (#210's pattern; `ground-check.js` rules). After #210 is live.
5. **D-B rest (build yes, 12-12):** a picture on the relic card (not yet built). Take-apart only where construction is documented,
   labelled, never for an object a living tradition treats as sacred; any doubt → Carter. Secret-sacred objects stay unshown.
6. **D-C (build yes, 12-12):** one Pilgrimage site walkable in the headset, staying in VR; not an (S)/(R) site; name it and why in
   the reply. A holy site's new VR page is NEEDS CARTER at review.
7. **Carter's "b" follow-up (build yes):** deepen the brook and pond beds where #213 shrank the fish; after #213 is live. Check the
   bunni's size in ch03 after #210 (deepest 0.27 m).
8. Headless 960 px ground-check runs out of memory on `main` too: the JS heap after forced GC creeps ~10 MB a lap; find what is
   retained. Also the wing title and plate canvas textures seen alive twice after a rebuild (a race in `loadDetail`?).
9. Creatures' culling bounds (`fauna.js` swarms; after #212/#213 merge, they change that file). Plant scatters: Next 0.
10. Cut the Spine's ground into ~10 m pieces; re-measure. After Next 0: with bounds on, the Spine is under the triangle line in 7
   of 8 views; only looking along it stays over (401k), where everything is in view, so pieces alone may not fix it (fewer far
   plants would be a look question for Carter).
11. "109" is the lamp bulbs (`app.js:571`, 92 spheres, one mesh for the whole museum, drawn from the Spine though ch06 is not
   seen; 14.7k triangles both eyes): split per wing or cull with the portal set. "108" (instanced shader quad) still unidentified.
12. Readings, later steps; day and weather, later steps; more creatures (each needs a source first).
- Open from #209: dado band with no polygon offset; only if Carter still sees walls shimmer.
- Whoever next touches `tools/ground-check.js`: add the parted stem's downward drop (0.9 × lean², times the instance's y scale) to item 6 (#228 review note; the bounds hold anyway).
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
2026-11-22: 1 arches → #201, #202 LIVE. 2 stick walking → #191 LIVE. 3 hallway walls → #209 LIVE. 4 floors → #210 (approved,
in the stack). 5 sky from VR → #214 LIVE. 6–8 Pilgrimage/relics/characters → D-C, D-B.
2026-12-06 evening: sky control → #214 LIVE; floors in hallways → #210 + D-A; fish out of water → #213; see-through animals →
#212; Pilgrimage portals leave VR → D-C; relics hold/turn/zoom/take apart → D-B (#224 + picture).

## Needs Carter
- ~~Build loop stopped by a usage limit~~ **answered 12-19 ~20:16 UTC:** Carter's usage screen shows the weekly limit reset at
  20:00 UTC (1% used). The build loop's 20:41 run should work; it does the VR chain first (merges-first).
- **Rule conflict, flagged:** merges-first (12-14) says no new construction in any wake while mergeable items wait; the VR
  loop's task says build a batch. **Answered 12-19: "your call" → the VR loop holds new building until the list clears.**
- ~~#224 relic grab yes~~ **yes 12-19** (`decisions-2026-12-19-carter-vr-224-228-yes-hold.md`).
- ~~#228 culling yes~~ **yes 12-19** (same file); merges after #210.
- **#212, #213, #210:** your yes is on file for each. Nothing needed.
- **#214 (live):** in the headset, run and stop the sky from the plaque.
- **Branch `loop/vr-floors-spine-hall`:** delete approved; left for the branch clean-up (Carter 12-12). Do not ask again.
