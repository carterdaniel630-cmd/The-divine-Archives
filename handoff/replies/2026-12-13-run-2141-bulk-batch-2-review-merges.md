# Build loop run 2026-12-13 21:41 UTC (scheduled) — bulk batch 2: review batch and merges

Lock taken 21:42, released at write-back. `main` at start `d6a1e289`, at end `057fba52` (#221 see below).
Graph: `graphify update .` at start. Quality brake: not triggered (2 of 2 reviews clean).

## (1) Review batch (PRs this run wrote none of)
- **#222** Journal phone ceiling `25e1697a`: PASS 0. Independent headless check: phone tomb camera top 108 → 84 (ceiling
  ends at 96, now on screen), open air and desktop unchanged, no script errors, no sideways scroll.
- **#223** ch01/ch02 source logs `703e2a8a`: PASS 0. Each log's "Sources cited" equals the chapter's published Sources list
  link for link (24 = 24 each, by script). Three sample source pages could not be opened (page fetches refused in this run);
  they were already on the published pages, so not blocking.
- Report: `2026-12-13-run-2141-pr222-pr223-independent-review.md`; filed on `review-log` `3c7a577d`
  (`reviews/loop/`, index `reviews/2026-12-13-loop-audit-fixes-pr222-pr223.md`, line in `reviews/runs.md`).

## (2) Merges, by class (b): audit fix list approved as a list (`decisions-2026-12-13-carter-a-audit-item-3.md`)
- **#222 MERGED** fast-forward `d6a1e289` → `25e1697a`; every GitHub check green incl. Lighthouse; local checks
  (build no diff, 18/18, 51/51, review-checks 9/0/0) and headless phone + desktop passed; deploy green.
- **#223 MERGED** `25e1697a` → `057fba52`. Stacking: `main` (#222 only, already reviewed) merged into
  `loop/ch01-ch02-source-logs` as `057fba52`; local checks re-run on it (no build diff, 18/18, 51/51, 9/0/0); GitHub 7/7 green
  (Lighthouse is path-filtered to `docs/**`; this PR changes no page). Deploy green.
- Live pages not opened from here (build sessions cannot reach the live address).

## (3) #221 CLAUDE.md pacing (Carter's per-item yes, `decisions-2026-12-13-carter-a-a-quotes-221.md` 2)
- Delta check of the live session's re-sync `2eb63377` (made by ..WzTp1wSh): **PASS 0**. Its diff against its base equals
  the reviewed CLAUDE.md change exactly; the only other difference from the old diff is LICENSE, an artifact of the old base
  (the re-sync correctly keeps #220's sentence).
- Stacked onto `main` `057fba52` as **`d9eb92a7`** (merge adds only #223's reviewed diff; diff to `main` is CLAUDE.md, 4 in, 1 out).
  Local checks on `d9eb92a7`: no build diff, 18/18, 51/51, review-checks 9/0/0. Outcome recorded in STATUS / MERGEABLE.

## Not done this run
- Museum quotes fix (v54 Behistun, v82 Tibetan Book of the Dead; Carter's build yes, same decision file 1): needs the two
  books opened, and this run's page fetches were refused. Next build batch, or a live session that can open pages.
- BACKLOG count refresh. Found: **B004** (Zeus "scan of a cast") is already done on `main` (`tools/build-museum.js` l.211
  reads "from a scan of a plaster cast of the Artemision bronze"). B005/B006 need source pages opened. B007 is in VR files
  (`xr-move.js`), left to the VR loop.
