# VR run 18:32 (scheduled): fix 0e, second item: the inspector's links are buttons → #282

**Built.** PR **#282** `loop/vr-inspector-links` **`f9ede779`**, to `main`, stacked on #281 `3db24733`.

**What a visitor sees.** Open a Vault case in the museum, or a relic copy on a Pilgrimage site's page: the panel ends with its
links. Outside a walkthrough they ran together as plain text ("Open the Vault entryThe evidence, honestly"; found by the #275
review, VR-STATUS 0e). They are now separate buttons (gold, and outlined), as on the room card. In the narrow panel they sit one
above the other.

**Cause and change.** `docs/museum/museum.css`: the inspector panel's `.mu-actions` button rules were scoped to `.mu-ritual`
(walkthroughs only). They now apply to every `.mu-insp-panel`; `.mu-ritual .mu-insp-panel .mu-actions` keeps its own top margin
(.4rem), so walkthroughs are unchanged. The museum's and the site's inspector are the same panel (`inspect.js`), so one rule
fixes both. Cache key `museum.css?v=13` in `tools/build-pages.js`, `docs/museum.html` and the 14 built site pages
(`pilgrimage/arcade.html` keeps its own old key `v=7`, untouched). No script changed.

## Checks on `f9ede779`
- Full build order (stamp-dates → og → vault → chapters → pages → museum → framework → entity-registry → sky): no output beyond
  this change. 19/19 `tools/verify-*.js`; framework tests 51 pass, 0 fail; `review-checks.js --base origin/main --build`: 9 passed, 0 failed, 0 warnings.
- New `tools/inspector-links-check.js` (desktop 1280×720 and phone 390×844): every relic copy on the Great Pyramid page that
  shows links (6 of 6) and every Vault case opened from the museum (20 of 20): each link a padded button, filled or outlined,
  neighbours on a row apart; 0 script errors. **All ok.** Negative control (`BASE` = #281's head): **fails, 0 of 26 pass there.**
  Note for the reviewer: inside a flex row the browser reports an inline-block child as `block`; the check accepts that only
  when the row is flex (the room card's row behaves the same). My first run missed that and failed its own fix; corrected.
- `museum-baseline.js` (412×915, 4× throttle): 0 errors; 35 / 66 / 62 draw calls (budget 100); about 2.8 MB.
- The VR button stays hidden where the headset mode is missing: 360 and 390 px, `navigator.xr` present but no immersive VR →
  button hidden, 0 script errors.
- GitHub at write-back: 8 of 9 green, Lighthouse still running (the review run confirms it).
- Pictures: `2026-12-26-1832-282-museum-before.webp` (#281) / `-museum-after.webp` (the Pyramid Texts of Unas case, desktop), and
  `-pyramid-phone-after.webp` (the Great Pyramid page, phone).
- frontend-design skill: not installed in this session (CLAUDE.md asks it for visual passes; this is a one-rule style fix that
  copies the room card's existing button look).

## Not done / for later
- The rest of 0e stays in VR-STATUS → Next (tests of the held-dark doorway path and the arch's "pyramid not live" fallback; the
  sound check's part-way read; the `engine.js` advisories).

Merged nothing. Needs an independent review (a run that wrote none of it), then Carter's per-item yes; merges after #281.
