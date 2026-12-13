# PR #219 independent review — Newgrange 79–85 m (live session ..WzTkj9Ke on Carter's "a", 2026-12-13 ~16:55 UTC)

**Verdict: PASS, 0 open findings.** Reviewer wrote none of #219 (built by ..WzTm66uA). Candidate `7ecfc01a` on `main` `fd2b66a4`.

- **Source re-opened:** https://www.newgrange.com/description.htm, title "Newgrange Description | Based on Claire O’Kelly’s
  Guide": "The diameter of the kerb (and mound) varies between 79m (260 ft) NW-SE and 85m (280 ft) NE-SW. It encloses an area
  of just over one acre."; "At present the cairn is about 11m (36 ft) high…"; Source: "Based on Illustrated Guide to
  Newgrange by Claire O'Kelly." (The fetch tool served a stored copy taken 2026-12-13 02:15 UTC; the builder opened it live
  at ~14:41 UTC with the same words.)
- **Against Carter's ruling** (`decisions-2026-12-13-carter-a-a-newgrange-license.md` 1): card and prerendered page say
  "about 79 to 85 metres across (it is oval; a lower published figure is 76 metres)"; 76 m stays sourced to WorldHistory;
  barred source absent; scope is the mound card, `dims.js` comment (model radius 40 m unchanged), registry build output and
  the source log. Height and area differences flagged in the log, not changed: correct per "never change what the claim says".
- **REVIEWER §3–§4:** no new content, no pending tag touched, nothing religiously sensitive; Wikipedia share 1/15.
- **GitHub on `7ecfc01a`:** 10/10 green incl. Lighthouse.
- **Local on `7ecfc01a`:** build order no diff; verify 18/18; tests 51/51; review-checks `--base origin/main --build` 9/0/0;
  390 px headless: `pilgrimage/newgrange.html` carries the new text, scroll width 390, no script errors (only the Google
  Fonts request, blocked by this sandbox's network); the walkable site loads with no errors, scroll width 399 — **identical
  on `main`**, so pre-existing, not from #219 (noted for a later fix).
