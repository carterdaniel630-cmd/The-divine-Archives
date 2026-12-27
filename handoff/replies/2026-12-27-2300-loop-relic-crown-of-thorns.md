# Build loop run 23:00 (2026-12-27): relic fill Pass 1, Crown of Thorns V06 → PR #303

Times from `date -u`. Chained from run 22:56.

## Run start
- No `handoff/HALT`; no LOCK; lock taken 23:01 (`03ad9621`).
- `handoff/loop/CLAIM-merge-300-299.md` (22:41Z, live session) still holds `main`, `loop/ch43-1487-both-sides`, `loop/lively-shop`:
  so Next (1), **merge #301, was not done** (main still `eebdd728` at 23:13). It waits for the claim to clear or go stale (01:41Z).
- No new Carter ruling since run 22:56. **New atlas note:** `f4600995` (23:09 UTC, "relic-fill: armory-finished v-files", part 3):
  12 builds under `handoff/relic-fill/` (Black Stone `black-stone-kaaba-v5.html`, Codex Gigas v2, Dead Sea Scroll Jar v2,
  Awithlaknannai, Hnefatafl v2, Senet v2, Spirit Board v3, Alchemist's Magnum Opus v2, Antikythera v2, Astrolabe v2, Royal Game
  of Ur v2, Treaty of Kadesh). Folded into STATUS Next (2): the exact-Vault-home ones (Codex Gigas, Dead Sea Scrolls) join the
  Pass 1 queue; the Black Stone v5 is an HTML build, not the `blackstone-real.glb` the swap commission asks for, so the swap
  still waits, and it is a sacred object (NEEDS CARTER by rule); the rest are game boards / homeless (own yes). Crown of Thorns
  is not among the "repo copies differ" builds, so the v2 used here is current.

## The item: PR #303 (`loop/relic-crown-of-thorns` `9300a537`, on `main` `eebdd728`)
- atlas's `crown-of-thorns-v2.html` ported to the site's three.js r186 as `docs/vault/crown-of-thorns-viewer.html`; linked from
  V06's "Study the object" (new optional `study.rendition` in `tools/build-vault.js`; rendition pages added to the sitemap in
  `tools/build-pages.js`); V06 `pending: true`.
- **Pass 1** (`handoff/relic-fill/crown-of-thorns/PASS1.md` on the PR branch): named-detail audit (Paris ring matches V06 in kind;
  binding spacing unchecked against a photograph) and the plaque line by line. Four lines fixed: painter list (no source) →
  "The Gospels do not describe its shape"; "leading identification … native to the Levant" (ranked an open question; TSO gives no
  Levant) → "Tradition names two … which was used, if either, is not known"; paired spines as the sources state; unsourced
  rose-prickle botany removed. Sources: Trees and Shrubs Online (Owen Johnson 2024), *Paliurus spina-christi* and *Ziziphus*,
  read this run; Wikipedia as pointer; ODU "Thorns" page **not opened** (fetch permission not answered), nothing rests on it.
- **Not possible:** a side-by-side with atlas's render (none in the repo; the old engine is not here). Lights re-tuned by reasoning
  (×π, candles ×π×2.2, decay 1). The phone screenshot shows a glare on the gold case base at the lower corners: for the reviewer.
- Local checks on `9300a537`: full build order; verify 19/19; framework tests 51/0; `review-checks --base origin/main --build`
  10 passed, 1 warning (V06 Wikipedia share 45%, 44% before this PR); headless iPhone 13 (one at a time): no script errors, first
  frame ~1.1 s, both views, entry link works. Screenshots `handoff/previews/relic-crown-of-thorns/` (PR branch).
- GitHub at 23:13: links success; the rest queued or running.
- frontend-design skill: not installed in this session.

## Merged
Nothing.

## Next
(1) review #303 by a run that wrote none of it (not run 23:00), and GitHub green incl. Lighthouse; then Carter's per-item yes;
(2) merge #301 once the claim clears or goes stale (01:41Z); (3) next exact Vault home for Pass 1 (Codex Gigas or Dead Sea Scrolls);
then STATUS 0mo's (3)–(5).

Needs your decision: nothing new this run (#303 goes to Carter after its review).
