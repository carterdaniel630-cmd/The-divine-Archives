# Carter's note, 2026-12-06 ~03:30 UTC (live): "add dynamic network graphs and deeper semantic search"

Carter's words: side note given to him "concerning the whole project": "add dynamic network graphs and deeper semantic search."
Status: **idea recorded; new feature, so nothing is built until Carter picks a scope** (CLAUDE.md: new features need his yes).

## What the site already has (checked 2026-12-06 on `main` `2783670b`)
- `docs/search.html` + `docs/assets/search-index.json` (370 entries, ~720 KB): word search, not meaning search.
  Speed fix D8 (load search on demand) is already approved and queued.
- The entity registry `framework/registry/` (built by `tools/build-entity-registry.js`): ~4,700 linked entries
  (83 chapters, 30 traditions, 199 Pantheon figures, 88 Vault objects, 74 Pilgrimage sites, 504 symbols, 1,835 sources…).
  It is the ready data for a network graph; no new research needed for the links it already holds.
- `docs/compare.html` (side-by-side traditions).

## Options put to Carter
- **Network graph:** an "Explore the web" page: a moving map of traditions, chapters, figures, objects and sites, drawn from
  the registry; tap a dot to see its links and open its page. Phone-first, Lighthouse budget, no outside services.
- **Deeper search, two levels:**
  1. No AI, no accounts: search that understands other names and spellings (e.g. Ra/Re, Thoth/Djehuty), filters by era and
     kind, and shows "connected" results from the graph.
  2. True meaning search ("stories where a god dies and returns"): needs either an AI model run at build time (a large
     download; may not be possible from build sessions) or Cloudflare's AI service (account and possible cost: Carter only).

---

# Second note, same session (~03:45 UTC), also sent to Carter

"it would need long-term preservation safeguards (fixing the fragility of external image hotlinks), deeper primary-source
citations (linking exact verses and archaeological catalog numbers), and collaborative scholar verification to scale past
what one person can manually review."

## Checked against `main` `2783670b` (2026-12-06)
1. **Image hotlinks: not the case here.** No page loads an image from another site: 0 external `<img src>`; all 326 images
   are stored on the site itself. The outside dependencies that do exist: Google Fonts on every page (already fixed by the
   approved speed fix D8, "self-host fonts"), Sketchfab scans (loaded only when a visitor asks, by design), and the
   **~1,800 cited source links**, which can rot over time. A real safeguard for those: save an archived copy of every cited
   page (Internet Archive) and show it beside the live link, plus a scheduled dead-link check.
2. **Exact verses and catalogue numbers: partly done.** About 5 of 90 Vault entries give a museum catalogue or accession
   number (rough count by pattern). Chapters cite scripture by book and section in places, but not consistently to the verse.
   A pass adding museum numbers to every Vault object and verse references to every quoted scripture is research work the
   loop can do under the sourcing standard.
3. **Outside scholar verification: Carter's call.** Needs real people: who to invite, how to credit them, and possibly money
   or accounts. Nothing is set up. The site already has the in-house reviewer and auditor, and the pending-review tags.
