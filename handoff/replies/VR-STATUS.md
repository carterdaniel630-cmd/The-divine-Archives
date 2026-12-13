# VR loop STATUS (overwritten every run)

**As of:** 2026-12-13 ~16:50 UTC. This run (scheduled; the 14:16Z VR-LOCK of ..WzTn7mPP was stale and overwritten: that run
stacked #210 and pushed `d30218fb`, then stopped before checks or write-back): **delta check of the #210 stack `d30218fb`: PASS,
0 findings.** Rebuilt the stack independently from the reviewed heads: tree byte-identical. Local checks pass (build no diff,
verify 19/19, tests 51/51, review-checks 9/0/0, xr-entry 201 ok, ground-check 109 ok at 960/390/360 with no crash, fish-check 68 ok,
baseline 0 errors 38/82/64). **GitHub 7/7 green incl. Lighthouse.** Filed on `review-log`. Reply `vr/2026-12-13-1650-delta-210-stack.md`.
Meanwhile `main` moved to `fd2b66a4` (#218, a Pilgrimage file; no museum file). VR-LOCK released. Chaining (Next 1).

## Done
- **#217 + #214 LIVE** on `main` `f7f0197d` (deploy 330, 2026-12-13 ~04:15 UTC). Carter: in the headset, run and stop the sky from the plaque.
- **#213** `loop/vr-fish-under-water` **`de99c586`** (stacked on #212 `5c9b58a4`, on `main` `f7f0197d`): fish stay in the water.
  Stack 12-13 ~10:50 (..WzToisnV); **delta check 12-13 ~11:30 (..WzTpYKJk) PASS 0; GitHub 9/9 green incl. Lighthouse.**
  **Carter's "a" to audit item 3 given 12-13 (`475a954e`): mergeable right after #212.** Needs a re-sync onto `main` `70000ded` (build loop).
- **#212** `loop/vr-fauna-winding` **`5c9b58a4`** (on `main` `f7f0197d`): animals no longer see-through. **MERGEABLE NOW**:
  delta check 12-13 ~07:20 (..WzTkH5, did not re-sync) PASS 0; local checks pass; GitHub 8/8 green; Carter's "a" on file.
  The build loop (or a live session) fast-forwards `main` → `5c9b58a4`.
- **#210** `loop/vr-floors-egypt` **`d30218fb`** (stacked behind #213 12-13 ~14:20 on `main` `70000ded`; **stack delta check 12-13 ~16:50 PASS 0, GitHub 7/7 green**; was `f5cde6ab`, `f1866483`): floors match Egypt. ch03 marsh on its reed beds
  (34 % water, was 82 %), the Spine at your feet (30 %), the entrance hall at your feet with a stone rim and the pool in the middle
  (30 %, was 89 %); ch34's pool untouched. **Independent review 12-12 (..TnPBL8): would pass, 0 findings**; GitHub 8/8 green incl.
  Lighthouse. Note: 1 headless out-of-memory crash in 3 ground-check runs on #210, 0 in 1 on `main`; suggested order #217 first,
  then re-sync #210 onto it with a delta check. **Carter's yes given 12-12 ~22:29 UTC: "a", merge after #217**
  (`decisions-2026-12-12-carter-a-210-after-217.md`).
- LIVE on `main` (`fccf4f77`): #209 lamp lights fade; #202 archway teleport; #201 golden arch → Pilgrimage page; #191
  plaque press; #190 draw ledger; #189 frame-budget overlay; #188 tap-to-read; #187 portal culling; #185 static zones;
  #183 stick walking; #182 light rig; #181 harness; the living-ground stack; #166.

## In progress
- Nothing held by the VR loop. `handoff/loop/CLAIM-merge-213.md` (12-07) is stale.

## Next (in order)
1. **Re-sync the chain onto `main` `fd2b66a4`** (#218 changed only `docs/pilgrimage/sites/library-of-alexandria/site.js`): merge
   `fd2b66a4` into #212 `5c9b58a4`; merge that into #213 `de99c586`; merge that into #210 `d30218fb`. Expect clean merges (no
   shared file). Rebuild (no diff expected), full local checks on the #210 head (browser checks one at a time), GitHub green.
   Any loop may do it (build loop or VR loop); whoever re-syncs does **not** do step 2. If the build loop has already merged
   #212/#213, re-sync #210 onto the new `main` instead.
2. **Delta check of that re-sync** by a run that did not re-sync (the change over `d30218fb` etc. must be `fd2b66a4`'s only).
   Then #212 → #213 → #210 are mergeable back to back (Carter's yes for each on file; build loop or live session fast-forwards).
   Audit note for Carter: #210 changes the entrance hall and the Spine for every visitor, phones too.
3. **D-A (build yes, 12-12):** ground at your feet in all nine Age corridors (#210's pattern; `ground-check.js` rules).
   Best built on #210 once it is live.
4. **D-B (build yes, 12-12):** relics in the pilot rooms: hold / turn / zoom a copy in the headset + a picture on the card;
   take-apart only where construction is documented, labelled, never for an object a living tradition treats as sacred;
   any doubt → Carter. Secret-sacred objects stay unshown.
5. **D-C (build yes, 12-12):** one Pilgrimage site walkable in the headset, staying in VR; not an (S)/(R) site; name it
   and why in the reply. A holy site's new VR page is NEEDS CARTER at review.
6. **Carter's "b" follow-up (build yes):** deepen the brook and pond beds where #213 shrank the fish; build on #213 once
   merged. Check the bunni's size in ch03 after #210 (deepest 0.27 m).
7. Headless 960 px ground-check runs out of memory on `main` too (12-13, after #217's fix): part of this item. The JS heap after forced GC creeps about 10 MB a lap (52 → 64 → 72 MB): find what is retained. Also the wing title and
   plate canvas textures seen alive twice after a rebuild (a race in `loadDetail`?).
8. Ground culling bounds for plant scatters (`world.js` ~781) and creatures; re-measure (the Spine is over the Quest 2 lines).
9. Cut the Spine's ground into ~10 m pieces; re-measure.
10. Identify scene children "109" (92 instanced spheres) and "108" (instanced shader quad) by content.
11. Readings, later steps; day and weather, later steps; more creatures (each needs a source first).
- Open from #209: dado band with no polygon offset; only if Carter still sees walls shimmer.
- Whoever next touches `xr-move.js`: a dip half-run at session end finishes as a 0.1 s fade-in on re-entry (harmless).
  `portals.js`: its comment on room-check order is wrong (harmless).

G4 curtain: not needed for ch02 (Carter). Pending elements outside Egypt are veiled under OQ-4.

Notes for runs: headless Chromium (SwiftShader) can crash mid-route; the renderer holds 1–3 GB on the pilot route. A crash
is a result to report, not to retry away. `fish-check.js` runs about 13 min and `xr-entry-check.js` about 9 min: start them in the background
(`nohup ... > log &`) and poll the log, or the 10-minute command limit kills them. Commit with one plain `git commit -F <file>`, no `--amend`, no model names (no attribution line naming
one). `xr-entry-check.js` binds port 8791: never run two at once, nor beside `museum-baseline.js`; run beside two other
headless browser runs it once crashed Chromium (12-07): run the browser checks one at a time. `museum-baseline.js`
writes `baseline.json` at the repo root unless given an output path: give it one outside the repo
(`node tools/museum-baseline.js docs <scratch>/b.json`); that is how #212 picked up its stray file. Its JS heap figure
swings 50–82 MB run to run on `main` alone. The graphify CLI installs with `bash tools/graphify-session.sh` if missing.
`staging/ready-line`'s own `tools/` is older than `main`'s: run checks in a worktree of the PR branch. Live chat sessions
and the build loop also push to `staging/ready-line`: fetch before writing.

## Carter's walks, item by item
2026-11-22: 1 arches → #201, #202 LIVE. 2 stick walking: #191 LIVE. 3 hallway walls → #209 LIVE. 4 floors → #210 (approved, after #217).
5 sky from VR → **#214 ready to merge (in #217's `f7f0197d`)**. 6–8 Pilgrimage/relics/characters: new builds, see Needs Carter.
2026-12-06 evening: sky control → **#214 ready to merge**; floors in hallways → #210 + D-A; fish out of water → #213 built,
reviewed; see-through animals → #212 built, reviewed; Pilgrimage portals leave VR → D-C; relics hold/turn/zoom/take
apart → D-B.

## Needs Carter
- **Audit item 3:** answered "a" 12-13. #213 goes live right after #212 (build loop).
- **#212:** your "a" is on file and every check is now met: ready to go live (the build loop merges it; nothing needed from you).
- **#210:** "a" on file; stacked behind #213 (`d30218fb`) and checked (0 findings, all green). One routine re-sync onto today's `main`, then it goes live right after #212 and #213. Nothing needed from you.
- **#214 (live):** in the headset, run and stop the sky from the plaque.
- **E-1, D-A, D-B, D-C:** answered 12-12, all as recommended (see Next). Your yes for each piece once built and reviewed.
- **Branch `loop/vr-floors-spine-hall`:** delete approved; left for the branch clean-up (Carter 12-12). Do not ask again.
- Not VR: the whole site too dark is the build loop's.
