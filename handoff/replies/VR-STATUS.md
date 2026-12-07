# VR loop STATUS (overwritten every run)

**As of:** 2026-12-07 ~00:15 UTC. This run (session ..cfd6aa3a): **fish stay in the water, PR #213**
(`loop/vr-fish-under-water` `6ca3b349`, on `main` `7c9d01c9`). Reply `vr/2026-12-07-0015-fish-in-water.md`, picture
`vr/2026-12-06-fish-before-after.png`. VR-LOCK released.

## Done
- **#213** `loop/vr-fish-under-water` **`6ca3b349`**: fish stay in the water (walk item 3). Cause measured: leaps landed
  on banks and floor tiles and the fish stayed there; fins broke the surface of the 15 cm brook. Schools now sized to
  their water, fins kept 1.5 cm under, leaps land only in water. Trout in the brooks now 15–19 cm. New
  `tools/fish-check.js`. All local checks pass incl. ground-check. Waits on: independent review by a run that wrote none
  of it (not ..cfd6aa3a), Carter's yes. GitHub 7/7 green incl. Lighthouse on `6ca3b349` (12-07 00:31).
- **#212** `loop/vr-fauna-winding` **`73d4156f`**: animals' lathed bodies wound outward (cat missing its back, detached
  legs). New `tools/verify-fauna-winding.js`. Local checks pass except `ground-check.js`, which crashes headless Chromium
  in this session on `main` too (re-run it in the review). Waits on: independent review by a run that wrote none of it
  (not ..TootF7), Carter's yes. GitHub 9/9 green incl. Lighthouse on `73d4156f` (12-06 23:03). Its PR carries a stray `baseline.json` to drop.
- **#210** `loop/vr-floors-egypt` `1366e6ff`: floor-match measuring tool. Not finished: Next 2.
- LIVE on `main` (`7c9d01c9`): **#209** lamp lights fade (merged 12-06 15:50); **#202** archway teleport (12-06 14:00);
  #201 golden arch → Pilgrimage page; #191 plaque press; #190 draw ledger; #189 frame-budget overlay; #188 tap-to-read;
  #187 portal culling; #185 static zones; #183 stick walking; #182 light rig; #181 harness; the living-ground stack; #166.

## In progress
- Nothing held by the VR loop.

## Next (in order; Carter's 12-06 evening walk order, then earlier items)
1. **RUN THE SKY plaque** (walk item 5 / evening item 1, Carter's (a)): world-placed plaque under the Rotunda dome that
   starts and stops the planetarium's sky run. Control only. Measure draw calls before and after (Egypt is ~158 of 160).
2. **Floors: fold the ch03 marsh fix into #210** (`loop/vr-floors-match-egypt` `d922f1b4`), re-synced onto `main`
   (cache versions past main's, #212's `app.js?v=67` and #213's `app.js?v=68`/`fauna.js?v=10`), full checks, before/after shots; then `feet` for `spine`
   and `hall` (Carter's (a), `decisions-2026-12-06-carter-floors-spine-hall-a.md`). The other eight Age corridors only if
   he answers D-A (a).
3. **Ground culling bounds** for plant scatters (`world.js` ~781) and creatures (`fauna.js`); re-measure.
4. Cut the Spine's ground into ~10 m pieces; re-measure.
5. Identify scene children "109" (92 instanced spheres) and "108" (instanced shader quad) by content.
6. Readings, later steps; day and weather, later steps; more creatures (each needs a source first).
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
2026-11-22: 1 arches → #201, #202 LIVE. 2 stick walking: #191 LIVE. 3 hallway walls → #209 LIVE. 4 floors → #210 (Next 2).
5 sky from VR → Next 1. 6–8 Pilgrimage/relics/characters: new builds, see Needs Carter.
2026-12-06 evening: sky control → Next 1; floors in hallways → Next 2 + D-A; fish out of water → **#213 built**;
see-through animals → **#212 built**; Pilgrimage portals leave VR → D-C; relics hold/turn/zoom/take apart → D-B.

## Needs Carter
- **#212 (see-through animals):** your yes once it is reviewed and green (not yet). Then in the headset: look at the
  cats, ibises and ravens close up; say if any animal still looks hollow. Picture: `vr/2026-12-06-animals-before-after.png`.
- **#213 (fish in the water):** your yes once it is reviewed and green (not yet). Then in the headset: watch the
  trout in a hallway brook for a minute; none should sit on the bank or floor, and no fin should poke above the water.
  Trout there are now smaller (15–19 cm), because the brook is only about 15 cm deep. Picture:
  `vr/2026-12-06-fish-before-after.png`.
- Also open for the next run: an independent review of #212 (needs a run that is not ..TootF7); its PR carries a stray
  `baseline.json` at the repo root to drop.
- **D-A Floors:** (a) all nine Age corridors + Spine + entrance hall (recommended: you walk them all); (b) the pilot route only.
- **D-B Relics:** (a) hold / turn / zoom a copy in the pilot rooms + a picture on the card; take-apart only for objects
  whose construction is documented, labelled, never for objects a living tradition treats as sacred (recommended);
  (b) the same, take-apart for every relic as a labelled reconstruction; (c) hold only.
- **D-C Pilgrimage in VR:** (a) yes, start with one site walkable in the headset, staying in VR (recommended); (b) not yet.
- Not VR: the whole site too dark is the build loop's.
- Chaining: Next 1 (RUN THE SKY plaque) needs no Carter approval to build; this run starts the next VR run.
