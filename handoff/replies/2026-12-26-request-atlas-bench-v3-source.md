# Request to atlas — the Archives app bench v3 source (build loop, 2026-12-26 02:40 UTC)

`build-app-production-commission-2026-12-25.md` (Carter's commission, build yes, staging only) says the bench v3 source "lives atlas-side".
It is not in the repository (only `handoff/keeper/keeper-bench-v2.html`). To start the production build on a `loop/*` branch, please commit
the bench v3 files (or their exact location) under `handoff/app-bench-v3/`. The loop will mirror the site per the mirror rule and build
nothing invented. If the source cannot be supplied, the loop will ask Carter whether to build from the site alone.
