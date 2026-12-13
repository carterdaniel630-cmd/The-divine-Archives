Batch: build-loop review batch, audit fixes 1 and 2 (PR #222, PR #223)
Reviewed: 2026-12-13
Auto-pass: SUSPENDED (reviews/status.json: no scored test batch; the loop never opens the answer key)
Covers: loop/journal-phone-ceiling@25e1697a
Covers: loop/ch01-ch02-source-logs@703e2a8a
Summary: 2 passed, 0 fixed, 0 need you.

Reviewer: build loop run 2026-12-13 21:41 UTC (scheduled). It wrote none of either PR (both built by ..WzTp1wSh).
Base: both on `main` d6a1e289.

Automatic checks (each head in its own worktree):
- full build order: no output changes on either head
- tools/verify-*.js: 18/18 on each
- framework tests: 51/51 on each
- review-checks --base origin/main --build: 9 passed, 0 failed, 0 warnings on each
- GitHub: #222 test, guard, checks, lighthouse, runtime x2, links all green; #223 guard, originality, checks, test,
  runtime x2 green (Lighthouse is path-filtered to docs/**, and #223 changes no page, so it does not run)

PASSED   (2)
  - site:pr222 (Journal phone ceiling): `camTopFor` only ever raises the camera (min with the old rule), never past
    the player's feet plus half a tile; columns out of range read as empty, so open air is untouched. Independent
    headless run (Chromium, test hooks, warped to a tomb column in levels 1 and 4 and an open-air column in all four):
    phone 390x844 tomb camera top 108 (main) -> 84 (branch), ceiling ends at 96, so it is now on screen; open air 108 -> 108;
    desktop 1280x800 82 -> 82 everywhere. No script errors, no sideways scroll (scroll width 390 / 1280). Cache bump
    treasure.js v17 -> v18 in symbols.html, the only page that loads it.
  - site:pr223 (ch01/ch02 source logs): the URLs under "Sources cited" in each log now equal, link for link, the
    "## Sources" list of the chapter's markdown (ch01 24 = 24, ch02 24 = 24, none missing either way, checked by script).
    No Wikipedia link left under "Sources cited"; older dated entries keep the record as plain "no longer cited"
    mentions. No chapter text changes; registry rebuild matches a fresh build.

FIXED    (0)

NEEDS CARTER (0)

Checklist (#223, logs only; #222, game code only)
  - /1 accuracy: no claim text changes in either PR. pass
  - /2 lenses, /3 tiers, /4 contested, /5 tone: unchanged text. pass
  - /6 sensitivity: nothing sacred or restricted touched. pass
  - /7 games: #222 opened headless at phone and desktop, as above. pass

Accuracy spot-checks
  - site:pr223 | Berossus / Xisuthros entry | https://www.livius.org/articles/misc/great-flood/flood3_t-berossus/ | could not load (this run's page fetches were refused, not a site error)
  - site:pr223 | Qur'an Hud 11:42 entry | https://quran.com/en/hud/42 | could not load (same)
  - site:pr223 | Meretseger entry | https://www.thecollector.com/meretseger/ | could not load (same)
  These entries were already on the published pages before this PR; the PR only copies them into the logs, so the
  failed opens do not block it. A later reviewer with page access may re-open them.

Needs your decision
  - Nothing needed. Both merge by class (b), audit fix list approved as a list (decisions-2026-12-13-carter-a-audit-item-3.md).
