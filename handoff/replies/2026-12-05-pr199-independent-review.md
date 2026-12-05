# 2026-12-05 — Independent review of PR #199 (`claude/project-thread-7z95lg` @ 40c5b918)

Also on review-log: reviews/2026-12-05-pr199-wikipedia-removal.md. Verdict: **PASS, 0 findings, 0 NEEDS CARTER.**

```
Batch: Barred source out of Ark Tablet (V90) and Flood (ch01) body text, wake order item 1 (PR #199)
Reviewed: 2026-12-05
Auto-pass: SUSPENDED (reviews/status.json: audit 2026-11-28, rolling accuracy 72%, below 90%)
Covers: claude/project-thread-7z95lg@40c5b918 (on main 228ac964)
Reviewer: a project thread session that wrote none of this PR (independent review, LOOP.md "Merging" 1)
Summary: 2 passed, 0 fixed, 0 need you (the merge itself is Carter's call, as always).

Automatic checks (run locally on 40c5b918):
  - review-checks --base origin/main --build: PASSED 9/9, 0 warnings; clean tree after the build
    (committed output matches a fresh build). Wikipedia share of sources/ch01-the-flood.md 14% (4/28).
  - every tools/verify-*.js: all 18 pass.
  - framework tests: 51 pass, 0 fail.
  - headless phone size (390x844) on a local server: ch01 and the Ark Tablet page load with 0 script or
    console errors, no sideways scroll; neither page's visible text contains "Wikipedia" or "Wikisource";
    the reworded 1985 lines render.
  - GitHub on 40c5b918: all 10 check runs completed and green, Lighthouse (mobile performance) included
    (finished 2026-12-05 ~20:27 UTC, read by this reviewer).

PASSED (2)
  - ch01: the only body change drops "and Wikipedia" from the 1985 first-sighting sentence (themes/ch01-the-flood.md,
    "The ark builder's manual"); the claim, the 2009 date and the "sources do not line up" flag are unchanged.
    Source log gains a dated note explaining the removal with a verbatim re-check. Built page, chapters.js,
    dates and sitemap follow. Checklist: 1 pass (spot-checks below), 2 pass (lens untouched),
    3 pass (evidence tiers untouched), 4 pass (the date disagreement stays flagged, not resolved),
    5 pass, 6 pass (nothing sensitive touched), 7 n/a.
  - v90: "(and the Wikipedia article on the 2014 replica)" removed from "What's genuinely open"; the 1985 claim now
    rests on Historia and the Jewish Chronicle, both already in the entry's Sources list. Claim unchanged; still
    open, not resolved. Checklist 1-6 pass, 7 n/a.

FIXED (0)

NEEDS CARTER (0)

Accuracy spot-checks (fetched 2026-12-05 by this reviewer)
  - ch01, v90 | Jewish Chronicle: first came across the tablet in 1985 | https://thejc.com/life/the-tablet-that-altered-the-story-of-noahs-ark-k3x6gkoe | supports ("Finkel first came across the tablet in 1985.")
  - ch01, v90 | Jewish Chronicle: owner left it with him in 2009 | same URL | supports ("only managed to convince Simmonds to leave it with him in 2009")
  - v90 | Historia: first shown in 1985 | https://historiamag.com/irving-finkel-and-the-ark/ | supports ("In 1985, a member of the public brought in a damaged clay tablet")
  - v90 | Historia: "another 14 years" before they met again | same URL | supports ("It was another 14 years before Finkel ran into Simmonds at an exhibition")
  (Both pages were read through a fetch tool's summary with short verbatim quotes, as the entry's own note says.)

Notes (not findings, outside this PR)
  - V90's Sources list cites "Archaeology Wiki" (archaeology.wiki), a separate archaeology news site, not Wikipedia.
  - sources/ch01-the-flood.md still carries 4 Wikipedia URLs in older check entries; the new note says they are
    history and no longer cited. Source logs are not on the site. Whether the ban covers log history is part of the
    open audit item "Wikipedia lines left in source logs after the strip" (status.json), not this PR.
  - Still to do under B020, per the wake-order note: Chichen Itza site.js credit line and dims.js comments, and the
    Newgrange dims.js comment, still name Wikipedia.

Merge conditions (handoff/LOOP.md "Merging")
  0. Class (c) honesty-wording fix, ordered by Carter (order-2026-12-01-claude-wake-order.md item 1).
  1. Independent review: this report, zero open findings.
  2. GitHub checks: 10/10 green on 40c5b918, Lighthouse included.
  3. Local checks: pass (above).
  4. No new content, no cleared tag, nothing sensitive: holds.
  5. Commits after the candidate: none.
  The push to main still waits for Carter's yes in the thread.

Needs your decision
  - Merge PR #199 to the live site ? Every condition is met. (Recommend yes.)
```
