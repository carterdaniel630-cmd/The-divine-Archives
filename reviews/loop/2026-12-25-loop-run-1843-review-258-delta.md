Batch: The doors, delta since the run-15:34 review: end-tag font fcaa6b7c and podcast door f6265626 (PR #258)
Reviewed: 2026-12-25 (build loop run 18:43; this run wrote none of #258)
Auto-pass: SUSPENDED (audit 2026-12-20: 17 of 20 agreed (85%); rolling accuracy 39/49 = 80%, below 90%)
Covers: loop/doors@f6265626
Summary: 0 passed, 0 fixed, 1 needs you (would pass, 0 open findings; the earlier finding site:pr258/1 is closed by Carter's price confirmation).

Automatic checks: pass (review-checks --base origin/main --build 9/0/0, no diff after build; verify-*.js all pass; framework 51/51; GitHub 8/8 success on f6265626 incl. Lighthouse; merges cleanly with main 360ddaf4)

PASSED   (0)

FIXED    (0)

NEEDS CARTER (1)
  - site:pr258: would pass, 0 open findings.
    - fcaa6b7c: the end tag "The past is still speaking." uses the footer's own italic (no --font-head), so no page fetches an extra font; present once on index, books and pantheon; Lighthouse green on the head.
    - f6265626: "The podcast, on Spotify ->" on the front-page door and a line on the Books page; both link to open.spotify.com/show/0W4gMbGavSqViBIvWQSgZu, the exact link recorded in decisions-2026-12-25-carter-1a-2rec-3a-4a-255-256-books.md (tracking parameters dropped); new tab, rel=noopener.
    - site:pr258/1 (five Gumroad prices) CLOSED: decisions-2026-12-25-prices-confirmed.md (Carter confirms The Doorway $12.99, Vols. VI-IX $9.99 each); books.html carries exactly those prices on l/lidsch, l/vcckrh, l/rdbdby, l/yrudlz, l/rcklbx.
    - Phone size (390x844): index.html and books.html 0 script errors, no sideways scroll, door and podcast line render in the site's style (only blocked Google Fonts requests in this sandbox). Pantheon 0 errors.
    - Rule 8: searched "0W4gMbGavSqViBIvWQSgZu" (3 files: index, books, the decision; no other Spotify link in docs/), "font-head" in archive.css (the end tag no longer uses it; the one remaining door rule is the chapter doors, unrelated). Nothing else found.
    - Still needs: Carter's per-item yes (a new page); a re-sync onto main after the VR merges if app.js versions collide (#258 does not change app.js today).

Accuracy spot-checks
  - site:pr258 | podcast link is Carter's | handoff/decisions-2026-12-25-carter-1a-2rec-3a-4a-255-256-books.md line 22 | supports
  - site:pr258 | five prices | handoff/decisions-2026-12-25-prices-confirmed.md | supports

Needs your decision
  - Put #258 (Books page, footer Books link, front-page/museum/podcast doors) live? (asked in the batch notification)
