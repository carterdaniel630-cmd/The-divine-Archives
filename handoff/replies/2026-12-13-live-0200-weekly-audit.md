# 2026-12-13 ~02:00 UTC — weekly audit (overdue since 2026-11-28), live session ..WzTnfq on Carter's "a"

Report: `review-log` `reviews/2026-12-13-audit.md` (blind verdicts committed first, `fc0db8ba`; comparison and scorecard
`59a30808`). Decision: `decisions-2026-12-13-carter-a-run-audit-now.md`.

- 26 reviewer reports since 2026-11-28, one item each, re-reviewed blind (five briefed sub-reviewers, no reviewer text
  seen before `fc0db8ba`): **19 of 26 agreed (73%)**. Rolling over the last 3 audits 51/76 = **67%**. **Auto-pass stays
  off** (`reviews/status.json` updated). No test batch (KEY.md never opened).
- Disagreements (detail in the report): #192 LICENSE covers third-party files on a plain reading; #195 ch02 source log
  still short of its published list; #199 ch01 source log still lists Wikipedia; **#204 Newgrange 76–80 m: 85 m is
  published by a non-barred source** (newgrange.com, O'Kelly-based: 79–85 m, oval), so Carter's (a) rested on a wrong
  premise; #202 delta 2 (reviewer right); #213 fish-check asserts 1 cm not 1.5 cm, PR note still wrong; #210 (withdrawn
  after reading Carter's rulings; note only).
- Coverage: #197, #198, #207 reviews never filed on review-log (finding). Blind: #198 fixable (phone camera hides the
  tomb ceiling and spear warning, `treasure.js:968`), #197 and #207 agree.
- Why the scheduled audits stopped: auditor 12-02 failed at the usage limit, no 12-09 run on record; the build loop's
  "none in 7 days" fallback never fired.

## Needs Carter (also in STATUS)
1. Newgrange size: (a) "about 79 to 85 m across (oval)" + 76 m as a lower published figure (recommended); (b) keep 76–80.
2. LICENSE: (a) add "Third-party files keep their own licences" (recommended); (b) keep as is.
3. Audit fix list (ch02/ch01 logs, #198 phone camera, #213 check + note, file the 3 unfiled reviews): (a) approve as a
   list, merge by class (b) (recommended); (b) one by one.

Claim `loop/CLAIM-weekly-audit.md` moved to `loop/_to_delete/` (released).
