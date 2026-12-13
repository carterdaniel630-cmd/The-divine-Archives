# PR #207 independent review — search fix (www host, /arcade)

- **Reviewed:** `origin/main` `2783670b` ... `loop/search-fix-www` **`54504247`** (one commit, built by the live session ..01HFWzTpTN9z).
- **Reviewer:** build-loop scheduled run, session ..01HFWzTpWoXJ (wrote none of the site changes).
- **Date:** 2026-12-06 ~06:50 UTC.
- **Verdict: PASS, 0 findings.**

## What the PR changes (checked line by line)
- `SITE` constant moved from `https://getconexto.com` to `https://www.getconexto.com` in `tools/seo.js`, `build-pages.js`,
  `build-chapters.js`, `build-vault.js`; all prerendered pages rebuilt (canonical, `og:url`, `og:image`, `twitter:image`,
  JSON-LD breadcrumbs). Hand-written pages (404, about, compare, eras, index, methodology, museum, pantheon, pilgrimage,
  random, symbols, themes, traditions, vault, rotunda) edited the same way.
- `docs/sitemap.xml`: 211 of 211 addresses on www; `robots.txt` sitemap line on www.
- `data/rituals/weighing-of-the-heart.json` (+ its published copy): one page link moved to www. Citation text unchanged.
- New `docs/arcade.html`: noindex, canonical = home, forwards to `index.html#games`.
- Apart from `docs/arcade.html`, **every changed line only changes the host string** (diff filtered for any `+`/`-` line not
  containing `getconexto`: none outside the new file).

## §3 automatic checks (on `54504247`, this run)
- Full build order (stamp-dates, build-og, build-vault, build-chapters, build-pages, build-museum, build-framework,
  build-entity-registry, build-sky): committed output matches a fresh build (clean tree).
- All `tools/verify-*.js`: pass. `node --test framework/test/*.test.js`: 51/51.
- `review-checks.js --base origin/main --build`: **9 passed, 0 failed, 0 warnings.**

## §4 checklist
1. Accuracy: no chapter, Vault, Pantheon or source text changed. **Pass (n/a).**
2–5. Lens balance, tiers, contested claims, tone: no content changed. **Pass (n/a).**
6. Sensitivity: the hidden Arcade room `pilgrimage/arcade.html` stays noindex and out of the sitemap; no image, model or
   sacred object touched. **Pass.**
7. Headless (390 px, Playwright, served locally): `/arcade.html` lands on `index.html#games`; home, High Medieval era,
   ch49, Vault Papyrus of Ani and 404 all carry the www canonical; **0 page errors**.

## Leftover bare-domain mentions (all correctly left)
`docs/CNAME` (domain setting: Carter only), schema `$id` identifiers in `framework/schema/` (identifiers, not pages),
the share-card footer text in `tools/build-og.js`, user-agent strings in `tools/check-links.js` /
`build-originality-baseline.js`, a comment in `docs/site-config.js`, README.

## Notes (not findings)
- **Scope wording:** Carter's 1a scope reads "the Arcade page added to the sitemap". The Arcade is a section of the home
  page (already in the sitemap), and `/arcade` is a forwarding page marked noindex, so listing it in the sitemap would
  contradict its own noindex. Not listing it is the correct build; reported to Carter in plain words.
- **Live host not re-read by this run:** the egress proxy refused both getconexto.com and www.getconexto.com, and a web
  fetch was not permitted. The builder's PR body records a live read (www serves both `/vault` and `/vault.html`, 200).
- **Pre-existing, not from this PR:** the home page is 395 px wide at a 390 px phone (5 px sideways scroll); this PR
  changes only host strings in `index.html`. Logged for a later fix.

## GitHub checks on `54504247`
8 of 9 green. **Lighthouse failed** (05:26 UTC): "Era: High Medieval 92 → 80" (ch45 dipped then recovered on confirmation).
The diff on that page is host strings in meta tags only, which do not load anything, so a real cause is not plausible;
re-run requested 06:4x UTC under the "re-run, never assume" rule. Merge waits on that re-run.
