# Build loop run 02:44 (2026-12-20): build batch

Chained from run 02:36. No HALT; no LOCK (VR loop holds its own `VR-LOCK`, untouched). No new Carter ruling since STATUS
(02:44 UTC). No unreviewed loop PRs open, so this was a build batch (Bulk mode).

## The batch
1. **B132 (was mis-numbered "B131" in STATUS 0jz; B131 is the Pilgrimage environment pass): a site's own relics showed as a
   fallback shape.** Reproduced headless first on main `180bd08a`: Great Pyramid, "The ivory statuette of Khufu" registered in
   `museum/relics.js?v=2` only, the inspector reads `?v=3`, so it drew its generic stand-in. Fix: every Pilgrimage import of
   `museum/relics.js` → `?v=3` (engine + 14 section files), the 12 affected sites' `version` +1 (section cache key), engine key
   `v=8` → `v=9` (`tools/build-pages.js`, `arcade.html` by hand), pages rebuilt. **PR #233** `loop/pilgrimage-relics-v3`
   `99f1bb48`, **stacked on #232** (both touch `engine.js`). Before/after: `handoff/previews/relics-v3/statuette-before-after.png`.
   Checks: statuette and Qumran Enoch fragments now in v3; all 15 Pilgrimage pages load phone-size with no script errors
   (Google Fonts blocked in this sandbox only); Qumran walked s2→s4; full build order, every verify, 51/51 tests,
   `review-checks --base origin/main --build` 9/0/0. Side effect: each site no longer downloads the 160 KB relics file twice.
   Not fixed, harmless, noted: Great Pyramid and Qumran section files import their own `relics.js?v=1` while the engine uses
   `?v=<site version>` (two instances of pure builder functions; nothing registered in them).
2. **B018 preview-safety part (Carter's D14):** `handoff/previews/debate-table-3d.html`. The session token now stores plain-text
   entries (kind, tier, words, citation) instead of the log's HTML, and resume rebuilds them with text nodes; an old token's raw
   HTML is not restored. The three compare-well PARAPHRASE lines lost their quotation marks (Socrates, Nagarjuna, Nietzsche),
   words otherwise unchanged. Checked headless (three.js served from the site's vendored copy, controls stubbed): seal → reload →
   resume gives the same entries; planted tokens carrying `<img onerror>`, `<script>`, `<svg onload>` and a forged kind render as
   text and run nothing.
3. **B029 small defects (dispose, wording):** `handoff/integration/zodiac-glyphs.md`: `dispose()` clears the host only (it used to
   wipe the glyph's own SVG, so nothing could mount again); change noted in the file's caveats; node check mount / dispose /
   disposeAll / remount passes. Glyph paths unchanged and still unaudited. Oracle Bones v3 (`handoff/armory/batch-01/builds/`):
   the language guard the atlas audit asked for (F4): tag "Interpretive study"; "traced by hand rather than made from that scan,
   so the positions of its pits, cracks and signs are approximate, not exact". "Cambridge digitized" rests on the linked
   Cambridge news page's title (not opened this run).
4. **B125 deferred, re-measured:** on main 26 indexable pages lack JSON-LD, 14 lack og:image, 12 lack og:title/description, 0 lack
   a canonical (list in BACKLOG B125). It rewrites `tools/build-pages.js` and the Pilgrimage pages, the same files as #233, and
   batch items must not share files; it goes after #233 (or stacked on it).

Items 2 and 3 are `handoff/` previews and drafts only (no site change), committed on `staging/ready-line` as the B018 spec part
was. They still want an independent look by a run that wrote none of them (listed in STATUS Next).

## Merged
Nothing. #229/#230 wait on Carter's yes; #232 waits on his answer; #233 waits on review and #232.
