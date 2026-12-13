# Build loop ..WzTkj9Ke, 2026-12-13 16:41 UTC (scheduled)

**Items:** STATUS 0jj (2) PR #219 independent review; then, blocked, 0jj (3) LICENSE. VR stack (0jj 1) left to the VR
loop (VR-LOCK 16:42Z, re-syncing #212/#213/#210 onto `fd2b66a4`).

## PR #219 (Newgrange 79–85 m) — review half done, NOT merged
- This session wrote none of #219 (built by ..WzTm66uA).
- **Diff checked against Carter's ruling** (`decisions-2026-12-13-carter-a-a-newgrange-license.md` 1),
  `origin/main...7ecfc01a` (`main` = `fd2b66a4`, so no re-sync needed): card text in `site.js` and the prerendered
  `newgrange.html` match word for word; new `REF.ngd` added to the mound card's sources only; `dims.js` comment only
  (`D.R = 40` unchanged, 80 m inside 79–85 m); registry files are the build's output; source log entry 15, Wikipedia share
  line updated (1 in 15), "Where sources differ" records the history and flags height (11 vs 12 m) and area (one acre vs
  4,500 m²) without changing them. The barred source does not appear. **0 code findings.**
- **GitHub on `7ecfc01a`: 10/10 green, Lighthouse included.**
- **Source re-open refused:** the fetch of https://www.newgrange.com/description.htm was refused by the run's permission
  check (unanswered, unattended run). A search restricted to newgrange.com returned the page's title ("Newgrange
  Description") but none of its text, so the 79 m / 85 m wording is **not** re-confirmed by this run. Under the quality bar
  ("verify, don't assume") the review is incomplete and the merge was not carried out. Not filed on `review-log`
  (incomplete review).
- **Owed:** a session that can open the page (live, or a run whose fetches are allowed) re-opens it, confirms the quoted
  sentence, files the review, then the per-item fast-forward (Carter's yes on file). If the VR stack lands first, #219 needs
  a merge-only re-sync and a delta check.

## LICENSE third-party sentence — built and checked, NOT pushed
- On a fresh worktree from `origin/main` `fd2b66a4`, branch `loop/license-third-party`, one line added after Carter's text:
  "Third-party files keep their own licences (see the licence files beside them)." His wording otherwise unchanged.
- Checks: build order (no generated diff), verify 18/18, tests 51/51, review-checks `--base origin/main --build` 9/0/0.
  Nothing visual (LICENSE is not deployed).
- **The commit + branch push was refused by the run's permission check** (same as 0jd's scheduled runs). Not retried.
  The exact diff is saved at `handoff/previews/license-third-party/license.diff`: a session that can push applies it on a
  branch from `main`, opens the PR, then independent review + GitHub green + per-item merge.
- Note for the reviewer / Carter (flag, not changed): two third-party scans (CC0 Zeus, CC BY 3.0 Shiva) are credited in
  `docs/museum/statues.js` rather than in licence files beside them, so "see the licence files beside them" does not point
  at them literally. The approved wording was kept exactly; widening it (e.g. "…or the credits where they are used") would
  need Carter's word.

Needs your decision: allow this run's two blocked actions (open newgrange.com; push the LICENSE branch) — see STATUS.
