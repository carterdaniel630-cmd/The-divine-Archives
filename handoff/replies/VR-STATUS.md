# VR loop STATUS (overwritten every run)

**As of:** 2026-12-07 ~01:20 UTC. This run (session ..01HFWzTk1ZGwbvbar8xZvDWL): **RUN THE SKY plaque, PR #214**
(`loop/vr-sky-plaque` `bb4c115f`, on `main` `fccf4f77`). Reply `vr/2026-12-07-0120-sky-plaque.md`, picture
`vr/2026-12-07-sky-plaque.png`. VR-LOCK released.

## Done
- **#214** `loop/vr-sky-plaque` **`bb4c115f`**: RUN THE SKY in the headset (walk item 5, evening item 1, Carter's (a)).
  A plaque beside the star projector, facing the visitor; a press runs or stops the sky; the flat button follows. Kept
  out of the straight way between the Rotunda's arches (in it, a teleport aimed at the far arch pressed the plaque).
  Module fetched only where VR is offered. Rotunda worst view 156 draws unchanged; +4 in views facing it. All local
  checks pass (xr-entry 201/201). Waits on: independent review by a run that wrote none of it (not ..01HFWzTk1ZGw),
  GitHub green incl. Lighthouse, Carter's yes.
- **#213** `loop/vr-fish-under-water` **`6ca3b349`**: fish stay in the water. Independent review done (build loop, fix
  sound, 0 open findings after the MERGEABLE size correction: fish get smaller in more places than the PR said, see
  MERGEABLE). GitHub 7/7 green on `6ca3b349`. Waits on: re-sync onto `main` `fccf4f77` with fresh checks, Carter's yes.
- **#212** `loop/vr-fauna-winding` **`73d4156f`**: animals no longer see-through. Independent review done (build loop,
  fix sound, ground-check re-run all pass), **1 open finding: the stray `baseline.json` at the repo root** (a measuring
  tool's output committed by mistake). Waits on: that file out of the PR (see Needs Carter E-1), re-sync onto
  `fccf4f77` + delta check by a non-re-syncer, Carter's yes.
- **#210** `loop/vr-floors-egypt` `1366e6ff`: floor-match measuring tool. Not finished: Next 2.
- LIVE on `main` (`fccf4f77`): #209 lamp lights fade; #202 archway teleport; #201 golden arch → Pilgrimage page; #191
  plaque press; #190 draw ledger; #189 frame-budget overlay; #188 tap-to-read; #187 portal culling; #185 static zones;
  #183 stick walking; #182 light rig; #181 harness; the living-ground stack; #166.

## In progress
- Nothing held by the VR loop.

## Next (in order; Carter's 12-06 evening walk order, then earlier items)
1. **Re-sync #213 onto `main` `fccf4f77`** (merge main in; no shared files), full checks; then a delta check by a run
   that did not re-sync it. Then it waits only on Carter's yes.
2. **Floors: fold the ch03 marsh fix into #210** (`loop/vr-floors-match-egypt` `d922f1b4`), re-synced onto `main`
   (cache versions past main's and the open PRs': #212 `app.js?v=67`, #213 `v=68`/`fauna.js?v=10`, #214
   `v=69`/`sky.js?v=2`), full checks, before/after shots; then `feet` for `spine` and `hall` (Carter's (a),
   `decisions-2026-12-06-carter-floors-spine-hall-a.md`). The other eight Age corridors only if he answers D-A (a).
3. **#214 independent review** (a run that wrote none of it), filed on `review-log`.
4. Ground culling bounds for plant scatters (`world.js` ~781) and creatures (`fauna.js`); re-measure.
5. Cut the Spine's ground into ~10 m pieces; re-measure.
6. Identify scene children "109" (92 instanced spheres) and "108" (instanced shader quad) by content.
7. Readings, later steps; day and weather, later steps; more creatures (each needs a source first).
- #212's re-sync waits on Carter's E-1 (its stray file).
- Open from #209: dado band with no polygon offset; only if Carter still sees walls shimmer.
- Whoever next touches `xr-move.js`: a dip half-run at session end finishes as a 0.1 s fade-in on re-entry (harmless).
  `portals.js`: its comment on room-check order is wrong (harmless).

G4 curtain: not needed for ch02 (Carter). Pending elements outside Egypt are veiled under OQ-4.

Notes for runs: commit with one plain `git commit -F <file>`, no `--amend`, no model names (no attribution line naming
one). `xr-entry-check.js` binds port 8791: never run two at once, nor beside `museum-baseline.js`; run beside two other
headless browser runs it once crashed Chromium (12-07): run the browser checks one at a time. `museum-baseline.js`
writes `baseline.json` at the repo root unless given an output path: give it one outside the repo
(`node tools/museum-baseline.js docs <scratch>/b.json`); that is how #212 picked up its stray file. Its JS heap figure
swings 50–82 MB run to run on `main` alone. The graphify CLI installs with `bash tools/graphify-session.sh` if missing.
`staging/ready-line`'s own `tools/` is older than `main`'s: run checks in a worktree of the PR branch. Live chat sessions
and the build loop also push to `staging/ready-line`: fetch before writing.

## Carter's walks, item by item
2026-11-22: 1 arches → #201, #202 LIVE. 2 stick walking: #191 LIVE. 3 hallway walls → #209 LIVE. 4 floors → #210 (Next 2).
5 sky from VR → **#214 built**. 6–8 Pilgrimage/relics/characters: new builds, see Needs Carter.
2026-12-06 evening: sky control → **#214 built**; floors in hallways → Next 2 + D-A; fish out of water → #213 built,
reviewed; see-through animals → #212 built, reviewed; Pilgrimage portals leave VR → D-C; relics hold/turn/zoom/take
apart → D-B.

## Needs Carter
- **#214 (RUN THE SKY in the headset):** your yes once it is reviewed and green (not yet). Then in the headset: walk into
  the Rotunda, point at the plaque beside the star projector and tap; the sky turns at the flat site's speed (about 5° a
  second); say if that feels uncomfortable. Picture: `vr/2026-12-07-sky-plaque.png`.
- **#213 (fish in the water):** your yes once it is re-synced (Next 1). Note the review's correction: fish get smaller
  in more rooms than the PR said (MERGEABLE has the list).
- **E-1 #212's stray file.** The review's one finding is a stray `baseline.json` (a measuring tool's output) that #212
  added at the repo root. Taking it out of the PR deletes a file, which the loop never does on its own. (a) yes, take it
  out of #212 (recommended: it was never meant to ship); (b) leave it. Then your yes for #212 once re-synced and checked.
- **D-A Floors:** (a) all nine Age corridors + Spine + entrance hall (recommended: you walk them all); (b) the pilot route only.
- **D-B Relics:** (a) hold / turn / zoom a copy in the pilot rooms + a picture on the card; take-apart only for objects
  whose construction is documented, labelled, never for objects a living tradition treats as sacred (recommended);
  (b) the same, take-apart for every relic as a labelled reconstruction; (c) hold only.
- **D-C Pilgrimage in VR:** (a) yes, start with one site walkable in the headset, staying in VR (recommended); (b) not yet.
- Not VR: the whole site too dark is the build loop's.
- Chaining: Next 1 (re-sync #213) needs no Carter approval, but this run's call to start the next VR run was refused by
  the session's permission check (2026-12-07 ~01:25 UTC); the hourly run at :11 picks it up instead.
