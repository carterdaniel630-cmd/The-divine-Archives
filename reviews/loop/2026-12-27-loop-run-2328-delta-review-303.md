Batch: loop delta review, PR #303 Crown of Thorns V06 turnable rendition (relic fill Pass 1)
Reviewed: 2026-12-27
Auto-pass: SUSPENDED (audit 2026-12-20: rolling accuracy 80%, below 90%)
Covers: loop/relic-crown-of-thorns delta 9300a537..d5f9bd1e (fix a0e8d92b; merges 6a5742bd, d5f9bd1e); re-sync ab3f3ada by this run
Summary: 0 passed, 0 fixed, 1 needs you (would pass, 0 findings; sacred object and new page: Carter's per-item yes by rule).

Who wrote what: this run (23:28, chained from 23:15) wrote none of 9300a537 (run 23:00), a0e8d92b, 6a5742bd or d5f9bd1e (run 23:15).
This run wrote only the re-sync merge ab3f3ada (main cbe80a43, #301, merged in): it adds exactly #301's three files
(.github/workflows/framework.yml, tools/loop-reconcile.js, tools/test/loop-reconcile.test.js) and nothing else
(`git diff --name-only d5f9bd1e ab3f3ada`).

What was checked
- The fix commit a0e8d92b, line by line (3 files: viewer Paris card, PASS1.md, V06 source log).
- F1 wording against vault/v06-crown-of-thorns.md: the entry says "The continuity between these and the Paris relic
  cannot be demonstrated object by object. It is a tradition of succession". New card line: "Tradition holds that the
  Paris ring belongs to that crown; the link cannot be shown object by object." Matches; no claim stronger than the entry.
  "what Paris holds today" matches the entry (Notre-Dame, re-enshrined Dec 2024). Pass.
- F2 source-log line: the ODU page could NOT be re-opened by this run (the page fetch was refused: its permission request
  went unanswered in an unattended run). So the quoted wording is not re-confirmed here. Nothing on the plaque rests on
  that page (the plaque names only the two plants of tradition and says which, if either, was used is not known), and the
  log states plainly who opened it. A note, not a finding.
- The merges: every hand-written file of the PR (viewer, V06 page, vault-data, sitemap, build-pages.js, build-vault.js,
  source log, PASS1, V06 entry) is byte-identical between a0e8d92b and d5f9bd1e; the merge diffs touch only generated
  files (museum wings, registry), which `review-checks --build` confirms match a fresh build.

Automatic checks on ab3f3ada (this run): full build order (stamp-dates, build-og, vault, chapters, pages, museum,
framework, entity registry, sky) leaves the tree unchanged; every tools/verify-*.js passed; node --test framework + tools
57 passed, 0 failed; review-checks --base origin/main --build 10 passed, 0 failed, 1 warning (V06 source log Wikipedia
share 45%, 5 of 11: a note, as before). GitHub on d5f9bd1e at 23:34: checks, test, guard, links, runtime x2, originality
success; Lighthouse in progress. GitHub on ab3f3ada: started by this push.

Headless phone check (iPhone 13) on ab3f3ada: viewer loads, Paris view renders (ring of rushes with gold bindings on the
red base), the new F1 line is on the card, no script errors.

NEEDS CARTER (1)
  - site:pr303 loop/relic-crown-of-thorns@ab3f3ada: would pass, 0 open findings. A new page and a 3D rendition of a
    sacred object: always his per-item yes. Merge once GitHub (incl. Lighthouse) is green on the head.
    Look notes (from the builder and run 23:15): rushes read gold under candle light; gold base glares a little on a phone.

Needs your decision
  - #303: put the turnable Crown of Thorns live on the V06 page once every check is green? (a) yes; (b) hold.
