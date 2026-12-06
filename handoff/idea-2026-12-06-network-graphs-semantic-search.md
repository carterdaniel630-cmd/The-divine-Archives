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
