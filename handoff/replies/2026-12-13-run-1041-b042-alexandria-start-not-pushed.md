# Build loop run 2026-12-13 10:41 UTC — B042 Pilgrimage start snags: P-1 fixed and verified, push refused; P-2 gone

Scheduled run (session ..WzTjvadR). LOCK taken 10:42, released at the end of this run.

## Why this item
#211 is stopped (two runs in a row refused the PR-branch push; it waits on a live session). The weekly audit is
done (12-13). Every other line in Needs Carter waits on him. The highest-value loop-owned item left that needs no
page opens was **B042** (BACKLOG P3, "loop (class b bug fix)", orphaned since the 2026-11-07 health report): two
Pilgrimage start positions where the first step does nothing (value 3: what visitors feel on a phone).

## What was found (headless Chromium, `main` `f7f0197d`)
- **P-1 Library of Alexandria, section I: still real.** The Guide jump and the Walk-on stop both put the visitor at
  (0, 7), on the edge of the garden, which is a no-walk hole in the court floor (x −10…10, z −7…7). Facing the
  exedra, W moved **0 m** in 0.7 s; A/S/D slid along the edge. (The 11-07 report said "facing a column"; the view is
  actually across the garden to the exedra, with no column in front. The defect is the same: the first step forward
  does nothing.)
- **P-2 Qumran, Cave 1: no longer reproduces.** From the section start all four keys move (W 1.35 m, A 1.2, S 1.2,
  D 1.05 in 0.7 s). The start itself is unchanged since 11-02, so something else in the cave changed since 11-07.
  Nothing changed there. Every other Qumran and Alexandria section start also moves in all four directions.

## The fix (built, not pushed)
`docs/pilgrimage/sites/library-of-alexandria/site.js`: section I `start` and the matching Walk-on stop move from
(0, 7) to **(0, 10)**, on the paved walk, same direction (yaw 0, facing the exedra). Diff:
`handoff/previews/alexandria-start-p1/p1-start-fix.diff` (one file, 4 lines + a 2-line comment). Both had to move
together: arriving through the vestibule door uses `start`, and the route skips a stop it is already standing on.
Picture (phone, 390 px): `handoff/previews/alexandria-start-p1/before-after.jpg` — same view of the exedra, now with
the walk's paving at your feet.

## Checks on the fix (worktree on `origin/main` `f7f0197d` + the diff)
- Full build order (stamp-dates, og, vault, chapters, pages, museum, framework, registry, sky): no generated file
  changed.
- `tools/verify-*.js` 18/18; `node --test framework/test/*.test.js` 51/51;
  `review-checks.js --base origin/main --build` 9 passed / 0 failed / 0 warnings.
- Headless, phone 390 × 844: from the new start W 1.05 m, A 0.75, S 0.9, D 1.05 (no accidental trip through the hall
  doorway behind); no sideways scroll; 0 page errors (only the sandbox refusing Google Fonts).
- Whole Walk-on route walked stop by stop, before and after: identical stops apart from this one
  ((0, 7) → (0, 10)); the route still reaches the exedra, the east walk and the hall.
- The frontend-design skill is not installed in this session; this is a position fix, not a visual pass, and the
  look is unchanged.

## Not done
The commit + push of branch `loop/pilgrimage-alexandria-start` was **refused by this run's permission check**, as
with #211's PR-branch push this morning. Not retried any other way. So there is no PR yet.

## Still owed for B042
1. A session that can push applies the diff on a branch from `main`, pushes, opens the PR.
2. Independent review by a session that wrote none of it (REVIEWER §3–4; re-run the headless key and route checks).
3. GitHub green incl. Lighthouse, local checks on the exact head.
4. Merge: **per item** unless Carter says the 11-07 health report's P-1/P-2 count as an approved audit list (class
   (b)); the record does not show that he approved them as a list, so per item.

## Pattern worth Carter's eye
Three scheduled runs today (06:42, 07:41, 10:41) could push to `staging/ready-line` but not to any other branch.
Every loop item now ends with a change built and verified that only a live session can push. This is the same
permissions question as 2026-11-22 (A/B/C) and 2026-12-06 16:55 in Needs Carter.
