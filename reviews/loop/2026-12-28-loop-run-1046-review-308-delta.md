Batch: V09 Devil size out (PR #308), delta of the F1 fix
Reviewed: 2026-12-28 (build loop run 10:46, scheduled; this run wrote none of 75c7d528 or 97cee4e8)
Auto-pass: SUSPENDED (audit 2026-12-20: rolling accuracy 80%, below 90%)
Covers: loop/v09-devil-size 75c7d528..97cee4e8 (the whole PR re-read against origin/main e8e26aba as well)
Summary: 0 findings. Would pass. Carter's "b" is the yes (decisions-2026-12-28-carter-b-v09-devil-size-out.md).

What the delta changes (6 files): vault/v09-codex-gigas.md opening paragraph loses "nearly a metre high,"
(nothing else in the sentence changes); docs/vault/codex-gigas.html, search-index.json, sitemap.xml and
content/dates.json rebuilt to match; sources/v09-codex-gigas.md gains two lines saying why. No claim added,
no source added or removed. V09 stays pending: true.

F1 closed: no "metre high/tall" (or "meter") about the devil left anywhere under docs/, vault/ or museum/ on
97cee4e8 (git grep); the only mentions are the source log's own notes. The remaining "92 cm" lines are the
book's size, which is sourced and unchanged.

Checks run by this run on 97cee4e8: review-checks --base e8e26aba --build 10 passed, 0 failed, 1 warning
(pre-existing: V09 source log Wikipedia share); framework 51/0; all 19 verify scripts pass; headless 390 px of
vault/codex-gigas.html: no script errors (one blocked Google Fonts request from the sandbox), no sideways
scroll, no size phrase, no review label. GitHub 8 of 8 green on 97cee4e8 incl. Lighthouse.

Checklist: 1 accuracy: removal only (pass). 2 lenses: unchanged. 3 tiers: n/a. 4 contested: nothing asserted
(pass). 5 tone: pass. 6 sensitivity: not a sacred object; no image change (pass). 7 3D: viewer unchanged.

Before merge: main has moved (bd57cbae, the VR stack and #306 live 11:01 UTC); #308 needs a re-sync, local
checks and green incl. Lighthouse on the new head (LOOP.md Merging 2-3).

Needs your decision
  - Nothing needed.
