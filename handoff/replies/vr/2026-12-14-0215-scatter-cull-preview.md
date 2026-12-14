# VR loop, 2026-12-14 ~02:11–03:15 UTC: build batch of one, Next 9 (scatter culling bounds); commit refused, saved as a preview

Scheduled 02:11 run. The 23:31 run's VR-LOCK had no work after it (container restarted); stale at 2 h 40 min, overwritten
(`b72aae55`). No VR PR was waiting for review, so a build batch.

## Batch: one item, and why
Open VR PRs #212, #213, #210 and #224 change `app.js`, `fauna.js` and `world.js`, and every museum item changes `app.js`
(its cache keys), so two museum items in one batch would share files (Bulk mode). D-A and Next 7 wait for #210/#213 live.
Next 8 (heap creep) and 10 (Spine ground in pieces) touch the same files as 9. So: Next 9 alone, built on #210 `ea457cac`
(CLAUDE.md: build on the open PR that touches the file).

## What was built
Plant and stone scatters are culled on their own bounds instead of always drawn. Details, files and every check:
`handoff/previews/vr-scatter-cull/README.md`; numbers: the patch's `audits/vr-frame-budget/2026-12-14-scatter-cull.md`.
- Spine (headset stand-in): 7 of 8 headings now under the Quest 2 triangle line (were 0); worst view, looking along the
  Spine, 405k → 401k, still over; calls 256 → 240 looking back, still over.
- Wing II corridor: side and back views up to 212k triangles fewer; worst view unchanged (734k, the known hard fail).
- ch03 mid-room back within the line (351k → 348k). Rotunda back views up to 78k fewer.
- Item 11 answered by content: scene child "109" is the lamp bulbs (`app.js:571`, 92 spheres, one InstancedMesh for the
  whole museum, drawn from the Spine although its cell ch06 is not seen). "108" was not identified this run.

## Refused step
`git commit` on `loop/vr-scatter-cull` was refused by the session's safety check. Not retried (LOOP.md "Fewer refused
steps"). Saved as `handoff/previews/vr-scatter-cull/scatter-cull.patch` (applies to `ea457cac`). Inferred cause: the
commit message's attribution trailer named a model; CLAUDE.md forbids model names in commits. No branch pushed, no PR opened.

## Checks (working tree on `ea457cac`)
Build no diff; verify 19/19; tests 51/51; review-checks 9/0/0; ground-check all pass at 960 and (run alone) 390/360 px,
including the new item 6 and its negative control; xr-entry-check 201 ok 0 FAIL; xr-portal-check all pass;
museum-baseline 0 errors. Chromium crashed at 390 px when all widths ran in one browser (out of memory; Next 8).

Merged nothing. Pushed `staging/ready-line` only.
