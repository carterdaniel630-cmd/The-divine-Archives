# VR loop, 2026-12-06 ~14:00 UTC: floors match Egypt (Next 2) — a second measurement, and a ready fix on a branch

Run ..01HFWzTnDFn91oFTqFyavR9H. This run took VR-LOCK at 10:19Z for Next 2, was stopped mid-run, and resumed after the
lock had gone stale; a later run (..01HFWzTotNHes3D5yyH6u5Kb) took it over at 12:13Z and opened **PR #210** for the same
piece. So this run does **not** open a second PR, does not touch VR-LOCK, VR-STATUS or MERGEABLE (the lock holder owns
them), and leaves its work here for that run and the next one to use.

## What #210 missed: how much of each floor is water
#210 measured heights (all three pilot grounds sit at the floor, no glass) and concluded nothing in scope differs from
Egypt. Heights do match. **What you stand on does not.** Share of the ground under water, 0.1 m grid, main `54504247`
(page measurement, and reproduced exactly by an offline copy of `world.js`'s height formulas):

| Area | Water underfoot | Deep enough for fish (>0.14 m) | Deepest |
|---|---|---|---|
| ch02 Egypt (reference) | **28 %** | 23 % | −0.30 m |
| Wing II corridor | 24 % | 4 % | −0.23 m |
| ch03 Mesopotamia | **82 %** | 20 % | −0.35 m |

In Egypt you walk on the Nile's sand banks with the water in its channel. In Mesopotamia four fifths of the floor is a
sheet of water at −0.06 m with mud visible beneath it: the visitor walks *over* the scenery, not on it, which is Carter's
original complaint ("the floor feels like it sits above the scenery in the ground"). Before/after shots, flat and headset
stand-in: `2026-12-06-ch03-marsh-before-after.png` (top three rows Mesopotamia, bottom row Egypt unchanged).

## The fix, built and checked, on branch `loop/vr-floors-match-egypt` (`d922f1b4`, off main `54504247`; no PR opened)
- `world.js` BIOME `marsh` (used only by ch03): reed beds at the floor, the marsh's own channel and pools in them, pool
  and channel never stacked. Result: water 34 % (fish water 18 %, was 20 %), deepest −0.27 m (was −0.35 m; the biome's
  own comment says ≤ 0.30 m). Reeds still stand along the beds' edges (478 plants, unchanged count). Egypt, the corridor
  and every other room unchanged. No new meshes, lights or draw calls.
- `ground-check.js` new check: no pilot area more than 40 % water underfoot. **Proved both ways:** with the old marsh it
  fails (ch03 83 %, all three viewports); with the fix it passes. `app.js`'s test hook `ground()` reports the share.
- Cache versions: `world.js?v=11`, `fauna.js?v=9`, `museum/app.js?v=67`.
- Checks on `d922f1b4`: full build order, no diff; verify 18/18; framework tests 51/51; `review-checks --base
  origin/main --build` 9/0/0; ground-check all passed at 960/390/360 px (one SwiftShader tab crash on a first run at 360 px,
  clean on the re-run); xr-entry-check all passed (150 checks, alone); museum-baseline 0 script errors.
- **Needs before it can be a PR:** main has moved (#202 merged), so re-sync onto main (app.js and museum.html versions
  will clash; bump past main's), re-run the checks, then open it, or fold it into #210. One PR for the piece, not two.

## Suggested for whoever holds VR-LOCK next
Use this as #210's build step: #210's own table shows the heights; add the water-share column, take the marsh fix,
and Next 2 becomes a real change Carter can walk (Mesopotamia walked on its reed beds, as Egypt is on its banks).
Whether a marsh should be mostly land is a look question; it stays within Carter's 11-28 ruling ("bring it to match
Egypt's treatment"), with the same reeds, creatures and water, so I'd treat it as buildable, but it goes to Carter per
item like every VR piece.
