Batch: Audit fixes 1 and 2 (PR #195)
Reviewed: 2026-11-30
Auto-pass: SUSPENDED (reviews/status.json on review-log; not changed by this run)
Covers: loop/audit-fixes-11-28@228ac964
Summary: 1 passed, 0 fixed, 0 need you.

Reviewer: build loop session ..01HFWzTokwZQUowS7UeHDi5F. It wrote none of #195 (built by ..01HFWzTknfQZTNrvxGxTLZ2R).
Scope: `origin/main` (4162a8b7) ... 228ac964, 6 files: `sources/ch02-egypt.md`, `sources/ch18-roman-mystery-cults.md`,
`tools/build-museum.js`, `docs/museum.html`, `framework/registry/{index,source}.json`.

Automatic checks (local, on 228ac964): full build order, no stray diffs; verify 18/18; framework tests 51/51;
`review-checks --base origin/main --build` 9 passed / 0 failed / 0 warnings (ch02 0/21, ch18 0/4 Wikipedia);
museum-baseline errors []. Headless iPhone 13 on `museum.html`: directory line reads "Zeus, from a scan of a plaster
cast of the Artemision bronze", 0 script errors, no sideways scroll. GitHub: 8/8 green on 228ac964 incl. Lighthouse
(00:44:55Z).

PASSED   (1)
  - site:pr195: the three changes do exactly what the audit (review-log `reviews/2026-11-28-audit.md`, l.58-69) named.
    - Fix 2: directory wording now matches the statue card and the source log (`sources/museum-statues-in-rooms.md`).
    - Fix 1: every URL left in the two logs is on the chapter's published list, except one pre-existing Emory
      Carlos Museum link in ch02 (not Wikipedia; the audit did not name it). No Wikipedia lines are left in either log.
      The ch18 Gap note describes the published entry correctly (it cites the Eleusis article for the end of Eleusis
      only). Julian's dates (361-363) are standard.
    - Registry: only the five removed Wikipedia sources and two re-listed published ones change (2037 → 2034).
    - Nothing touches a chapter page, a pending tag, or anything religiously sensitive. No new build.

FIXED    (0)

NEEDS CARTER (0)

Accuracy spot-checks
  - site:pr195 | Zeus figure is a scan of a plaster cast (SMK, KAS2100, CC0) | https://sketchfab.com/models/d4876aa609304682945145debedfc77e | supports ("a 3D scan of a plaster cast ... The scan is made from the cast (ref. KAS2100) in The Royal Cast Collection at SMK"; licence CC0; publisher SMK)

Notes for later (not findings, outside this PR's scope)
  - The ch18 published entry still pairs "Julian's revival and the anti-pagan laws" with only the Eleusis article; the
    log's Gap note keeps that visible. A wording fix there is a separate item.
  - The directory line says "Zeus"; the card flags Zeus or Poseidon as open. The short label is unchanged from before.

Needs your decision
  - Nothing needed.
