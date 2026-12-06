# PR #206 independent review (source-opening) — PASS, 0 findings

- **Reviewer:** live session ..01HFWzTpAfa3bg85F4wK9aAL, 2026-12-06 ~18:20 UTC. Wrote none of #206 (authors ..TpTN9z,
  ..TmdG9F, ..TmzYZK, ..TjqF9o). Carter present; he approved the page opens.
- **Candidate:** `loop/ch49-fixes` `fccf4f77`, fast-forwards from `main` `7c9d01c9`. Reviewed `origin/main...fccf4f77`
  against `reviews/REVIEWER.md` §3–§4.

## §3 automatic checks (on `fccf4f77`)
Full build order: no diff. `review-checks.js --base origin/main --build` 9 pass / 0 fail / 0 warn. All 18 `verify-*.js`
pass. `node --test framework/test/*.test.js` 51/51. Headless iPhone 13: `chapters/ch49.html` and `chapters/ch01.html`
(one of the relabelled pages) load with no script errors, width 390, new 1946 wording and "connected figures" box present.
GitHub: 10/10 green incl. Lighthouse on `fccf4f77`; `mergeable_state` clean.

## §4 content, sources opened 2026-12-06
- **F1 1946 rescript** (opening list, skeptical lens, evidence verdict). NDL "Imperial Rescript Denying His Divinity":
  "Emperor Hirohito declares that he is not a living god and that the concept of the Emperor's divinity is not true";
  no mention of Amaterasu or descent anywhere on the page. Shillony, Nissan Occasional Paper 30 (1999), p. 9: quotes the
  rescript's "false conception that the Emperor is divine (akitsu mikami)"; "he did not renounce anything"; "he could not
  renounce the divine descent which he and his ancestors had always claimed." The chapter's new wording (descent held;
  living god until 1946; how much was given up disputed) matches both. Contested point flagged, not resolved. ✔
- **F2 royal touch.** Hektoen (Pearce 2024): "Queen Anne (d. 1714) was the last English monarch to touch"; "Charles X …
  in 1824 at his coronation touched 121 people". The chapter says "until Queen Anne in the early 18th century, and in
  France as late as Charles X in the 1820s": supported, and it avoids the article's year (his coronation was 1825, as
  the source log notes). ✔
- **F3 Christ as the Greek translation** of māshîaḥ: wording fix, no new claim beyond ch07/ch16 sources. ✔
- **F4 Akitu reading debated.** JANES page returned only its metadata: Sommer, "The Babylonian Akitu Festival:
  Rectifying the King or Renewing the Cosmos", JANES 27 (2000). The title itself names the two readings the chapter now
  calls debated. The article body was not readable; the source log already says so. ✔ (note below)
- **Box relabel** "connected figures" (build-chapters.js, all chapter pages): label only, matches D3. ✔
- **cleared.json** ch49 entry: scope = the four fixes + the Wikipedia pointer swap; matches the diff (no other text in
  ch49 changed). ✔
- **No Wikipedia:** ch49 page 0; source log has 2 mentions, both notes recording the removal, no citations. ✔
- **Lenses / tiers / sensitivity:** unchanged outside the fixes; no sacred-object or restricted-site content.

## Findings
None open.

## Notes (not blocking this PR)
1. The source log credits the political "rectification" reading to J. Z. Smith; the JANES page did not show the article
   body, so that attribution is unverified. It appears only in the log, not on the page, and the log says the article
   was not opened.
2. Pre-existing, outside the re-clear scope: the Inca line's "hold court … be consulted" still lacks a source for those
   words (flagged by ..TjqF9o; with Carter).

**Verdict: PASS, 0 findings.** Merge per item on Carter's D3 (a) and his re-clear ruling.
