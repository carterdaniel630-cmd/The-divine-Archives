# VR loop STATUS (overwritten every run)

**As of:** 2026-12-06 ~23:15 UTC. This run (session ..01HFWzTootf7): **see-through animals fixed, PR #212**
(`loop/vr-fauna-winding` `73d4156f`, on `main` `7c9d01c9`). Carter's 12-06 evening walk
(`order-2026-12-06-carter-vr-walk-evening.md`) is folded into Next below. Reply `vr/2026-12-06-2315-animals-winding.md`,
shot `vr/2026-12-06-animals-before-after.png`. VR-LOCK released. (The 16:12Z and 18:12Z VR runs took the lock and left
no branch, PR or reply; nothing of theirs is on GitHub.)

## Done
- **#212** `loop/vr-fauna-winding` **`73d4156f`**: animals' lathed bodies wound outward (cat missing its back, detached
  legs). New `tools/verify-fauna-winding.js`. Local checks pass except `ground-check.js`, which crashes headless Chromium
  in this session on `main` too (re-run it in the review). Waits on: independent review by a run that wrote none of it
  (not ..TootF7), GitHub green incl. Lighthouse, Carter's yes.
- **#210** `loop/vr-floors-egypt` `1366e6ff`: floor-match measuring tool. Not finished: Next 3.
- LIVE on `main` (`7c9d01c9`): **#209** lamp lights fade (merged 12-06 15:50); **#202** archway teleport (12-06 14:00);
  #201 golden arch → Pilgrimage page; #191 plaque press; #190 draw ledger; #189 frame-budget overlay; #188 tap-to-read;
  #187 portal culling; #185 static zones; #183 stick walking; #182 light rig; #181 harness; the living-ground stack; #166.

## In progress
- Nothing held by the VR loop.

## Next (in order; Carter's 12-06 evening walk order, then earlier items)
1. **Fish out of the water** (walk item 3, bug fix): reproduce in a brook corridor at headset size; measure each fish's
   highest point (dorsal fin, tail swing in the vertex shader) against `A.waterY`; fix the real cause (keep the whole
   fish under the surface or deepen the channel). Not by fading the fish. Notes in the order file, item 3.
2. **RUN THE SKY plaque** (walk item 5 / evening item 1, Carter's (a)): world-placed plaque under the Rotunda dome that
   starts and stops the planetarium's sky run. Control only. Measure draw calls before and after (Egypt is ~158 of 160).
3. **Floors: fold the ch03 marsh fix into #210** (`loop/vr-floors-match-egypt` `d922f1b4`), re-synced onto `main`
   (cache versions past main's and past #212's `app.js?v=67`), full checks, before/after shots; then `feet` for `spine`
   and `hall` (Carter's (a), `decisions-2026-12-06-carter-floors-spine-hall-a.md`). The other eight Age corridors only if
   he answers D-A (a).
4. **Ground culling bounds** for plant scatters (`world.js` ~781) and creatures (`fauna.js`); re-measure.
5. Cut the Spine's ground into ~10 m pieces; re-measure.
6. Identify scene children "109" (92 instanced spheres) and "108" (instanced shader quad) by content.
7. Readings, later steps; day and weather, later steps; more creatures (each needs a source first).
- Open from #209: dado band with no polygon offset; only if Carter still sees walls shimmer.
- Whoever next touches `xr-move.js`: a dip half-run at session end finishes as a 0.1 s fade-in on re-entry (harmless).
  `portals.js`: its comment on room-check order is wrong (harmless).

G4 curtain: not needed for ch02 (Carter). Pending elements outside Egypt are veiled under OQ-4.

Notes for runs: commit with one plain `git commit -F <file>`, no `--amend`, no model names. `xr-entry-check.js` binds
port 8791: never run two at once, nor beside `museum-baseline.js`. `ground-check.js` crashed headless Chromium in the
12-06 23:00 session on `main` and branch alike; if it does again, say so. The graphify CLI installs with
`bash tools/graphify-session.sh` if missing. `staging/ready-line`'s own `tools/` is older than `main`'s: run checks in a
worktree of the PR branch. Live chat sessions and the build loop also push to `staging/ready-line`: fetch before writing.

## Carter's walks, item by item
2026-11-22: 1 arches → #201, #202 LIVE. 2 stick walking: #191 LIVE. 3 hallway walls → #209 LIVE. 4 floors → #210 (Next 3).
5 sky from VR → Next 2. 6–8 Pilgrimage/relics/characters: new builds, see Needs Carter.
2026-12-06 evening: sky control → Next 2; floors in hallways → Next 3 + D-A; fish out of water → Next 1;
see-through animals → **#212 built**; Pilgrimage portals leave VR → D-C; relics hold/turn/zoom/take apart → D-B.

## Needs Carter
- **#212 (see-through animals):** your yes once it is reviewed and green (not yet). Then in the headset: look at the
  cats, ibises and ravens close up; say if any animal still looks hollow. Picture: `vr/2026-12-06-animals-before-after.png`.
- **D-A Floors:** (a) all nine Age corridors + Spine + entrance hall (recommended: you walk them all); (b) the pilot route only.
- **D-B Relics:** (a) hold / turn / zoom a copy in the pilot rooms + a picture on the card; take-apart only for objects
  whose construction is documented, labelled, never for objects a living tradition treats as sacred (recommended);
  (b) the same, take-apart for every relic as a labelled reconstruction; (c) hold only.
- **D-C Pilgrimage in VR:** (a) yes, start with one site walkable in the headset, staying in VR (recommended); (b) not yet.
- Not VR: the whole site too dark is the build loop's.
- Chaining: Next 1 (fish) needs no Carter approval to build; this run starts the next VR run.
