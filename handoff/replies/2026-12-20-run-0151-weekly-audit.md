# Build loop run 01:51 UTC, 2026-12-20: the weekly audit

**What:** the weekly audit (LOOP.md step 7, value 6; last audit 2026-12-13), by a run that wrote none of the sampled items,
with four blind sub-reviewers. Report: `reviews/2026-12-20-audit.md` on `review-log` (blind verdicts committed first,
`34df2d37`; comparison `0fa5e407`). Scorecard row and `reviews/status.json` updated; one line in `reviews/runs.md`.

**Result:** 20 items (one per reviewer report since 12-13), 17 agreed (85%); rolling over the last three audits 39/49 = 80%.
Auto-pass stays off by rule. No planted-error test (the loop never opens KEY.md).

**Disagreements (all small, all already on main, none harmful today):**
- #211: `sources/ch39-satanism.md:11-12` still lists the old "2013" and "1856" under Sources cited.
- #221: CLAUDE.md points to LOOP.md "Bulk mode", which is only on `staging/ready-line`, not on main.
- #228: the VR plant-culling bound and its check leave out the small downward lean (reviewer saw it and measured it harmless).
- Coverage: #220 LICENSE had no filed review; re-reviewed: the "no copying" line isn't said to yield to the carve-out, and
  the two 3D scans have no licence file beside them.
- Side note: #225 changed `english.js` without bumping its cache number (low risk, museum files are served no-cache).

**Put to Carter** as one five-item audit fix list (STATUS → Needs Carter).

**Not done:** no headless browser checks in this audit (code read and checks run at each head instead).
