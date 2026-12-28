Batch: loop delta review #319 (ch29 equinox intent, F1–F3 fix and re-sync onto main); build loop run 20:07
Reviewed: 2026-12-28 20:16 UTC (this run wrote none of #319: built run 17:04, fixed by the live session of run 19:41, re-synced by run 17:04's session)
Auto-pass: SUSPENDED (reviews/status.json, 2026-12-20)
Covers: loop/ch29-equinox-intent@1aea0702 (fix delta 4532971f..65c9911e; merge 1aea0702 adds only main's already-live changes and rebuilt generated files)
Summary: 0 passed, 0 fixed, 1 need Carter (auto-pass suspended; 0 open findings, F1–F3 closed; would pass).

Automatic checks: full build order no drift; review-checks --base origin/main --build 10 passed / 0 failed / 1 warning (sources/ch29-maya.md 36% Wikipedia, older entries, not this change); verify 19/19; tests 51/0. Diff against main: ch29 markdown, its source log, its built page and generated files only. GitHub on 1aea0702: 9 of 10 green, Lighthouse in progress at 20:15.

Headless phone 390: ch29 renders, no sideways scroll (scrollWidth 390), no script errors (one blocked web-font request from this sandbox's network only); all three fixed wordings present on the page, "issue 149" gone.

PASSED   (0)

FIXED    (0)

NEEDS CARTER (1)
  - ch29: merge and re-clear are Carter's per item (new honesty wording, chapter set back to pending). Would pass.

Findings closed
  - ch29/F1: now "who had it photographed on fifteen days in March 2017"; matches the article's "Las fotos que amablemente tomó nuestro colega Miguel Ángel Cab Uicab del 15 al 29 de marzo de 2017" (quote recorded verbatim in part 3).
  - ch29/F2: now "found that it changes little over those days and can be seen for several weeks"; matches "en los 15 días consecutivos, el fenómeno no cambia mucho durante tal lapso" and "los efectos de luz y sombra ... pueden observarse durante varias semanas".
  - ch29/F3: page's sources list now gives "pp. 26–31" (printed); issue number kept only in the log, labelled as from the file name.
  Checklist on the changed sentence: lenses unchanged; contested claim named not resolved ("contested", both sides given); no proof language; tone descriptive; nothing religiously sensitive.

Accuracy spot-checks
  - ch29 | photographer, 15 days, several weeks, pages 26–31 | https://iaps.zrc-sazu.si/sites/default/files/sprajcsol_chichen_dzibilchaltun_am149.pdf | supports (checked against the verbatim quotes the live session recorded 20:04 in 2026-12-28-loop-run-1941-review-319-part3.md; not re-opened this run, which has no page reads)

Needs your decision
  - Put #319 (ch29: the equinox serpent's intent marked as contested) live once Lighthouse is green, and re-clear ch29? yes / hold
