# Carter's answer, 2026-12-25 ~03:47 UTC (live chat)

Asked: add one reviewer rule ("when a fact is corrected, search the whole site for the same mistake before passing it") to the
reviewer's instructions? The same message said the planted-error test should then be re-run to see if accuracy improves.

Carter's word, verbatim: "yes"

## Done
- `reviews/REVIEWER.md` §4 item 8, **live on `main`** (`ca86668d`, PR #245). Instructions only; no page changed. It covers corrected
  facts, labels, pointers and new checks, because those are the misses the 12-13 and 12-20 audits named.
- **Every review from now on follows item 8**, loop reviews included.

## Still to do
- The planted-error test. Only the scheduled auditor can plant and score it. October's (9 of 9) is the last one scored. The auditor's next
  run is Wed 2026-12-30; its 12-23 run failed on the usage limit. Auto-pass stays off until a fresh batch is scored at 90% or more.
- `docs/assets/pantheon-data.js`, entry `baphomet`: 1856 → 1854 (D5 "a"). Item 5 of `decisions-2026-12-25-carter-reorder-staged-work.md`.
- `main` moved to `ca86668d`: open PRs need a re-sync before they merge.
