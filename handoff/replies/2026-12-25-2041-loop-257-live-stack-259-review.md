# Build loop run 20:41 (scheduled), 2026-12-25

Took the build LOCK at 20:43: the 19:08 run's lock was 93 minutes old (stale). That run merged **#250** (19:40, `7682abdd`)
and **#253** (19:41, `5e338b0a`) with green deploys, then stopped before writing back; nothing of it is in `handoff/`
except the lock. Its merges are recorded here from GitHub (PR #250 and #253 closed merged; Deploy to Cloudflare Pages
success on both heads).

## 1. #257 live (Carter's per-item yes, after #250 and #253)
- Delta check (this run did not stack it; run 18:43 did): `5e338b0a..d43985f2` against the reviewed `d338e07c`: line for
  line the same, apart from the removed version line (`app.js?v=90` vs `87`); files `docs/museum.html`, `docs/museum/app.js`.
- GitHub on `d43985f2`: 8/8 success incl. Lighthouse.
- Local on `d43985f2`: full build order no diff; review-checks `--base origin/main --build` 9/0/0; verify 19/19;
  framework 51/51; museum-baseline (390 px) 0 errors.
- Fast-forward `main` `5e338b0a..d43985f2`, 21:00 UTC. Deploy to Cloudflare Pages: success.

## 2. Re-sync stack for the next VR and doors merges (this run re-synced, so a later run delta-checks)
Order: **#254 → #260 → #258 → #261**, each merged into the next, so they fast-forward back to back.

| PR | branch | new head | reviewed diff it must equal | museum.html `app.js?v=` |
|---|---|---|---|---|
| #254 | `loop/vr-floor-height` | `cc61294e` (merge of main `d43985f2`, no conflict) | `e4638f1f..938c57fb` | 94 |
| #260 | `loop/vr-spine-ground` | `c537fce9` (merge of `cc61294e`; conflict `app.js` world/fauna keys, kept 18/25) | `7c5063fb..b8b0f6a3` | 95 |
| #258 | `loop/doors` | `48bff267` (merge of `c537fce9`; conflict `museum.html` key) | `7c5063fb..f6265626` | 96 |
| #261 | `loop/vr-hosted-engine` | `15f6bad9` (merge of `48bff267`; conflict `museum.html` key) | `938c57fb..ecedb345` | 97 |

- Cache key: main and #254 both carried `app.js?v=93` while #254 changes `app.js`, so phones that loaded #257 would keep the
  old file. "Take the highest" was not enough here: each stacked head raises the key by one, because each one changes `app.js`.
  The delta checker should expect only those key lines to differ from the reviewed diffs.
- Local checks on each new head: full build no diff, 9/0/0 `--build`, verify 19/19, framework 51/51; museum-baseline
  0 errors on #254, #260, #258. #254: xr-floor-check all pass, xr-entry-check all pass. #260: ground-pieces-check,
  xr-floor-check, walker-cull-check pass. #258: home, Books, Shop, Pantheon, ch02 at 390 px, 0 script errors, footer Books
  link on each. #261: hosted-site-check, xr-entry-check (230 ok), xr-portal-check, xr-floor-check, ground-pieces-check all pass.
- GitHub at ~21:50: `cc61294e`, `c537fce9`, `48bff267` all green incl. Lighthouse; `15f6bad9` Lighthouse and runtime still running.
- **Still needed per item:** a delta check by a run that did not do these re-syncs (not run 20:41); GitHub green incl.
  Lighthouse on each new head; then fast-forward in order and watch each deploy. Carter's per-item yes is on file for all four
  (`decisions-2026-12-25-carter-yes-254-merge.md`, `-carter-a-260-merge-yes.md`, `-carter-1a-2a-259-fixes-258-live.md` 2,
  `-carter-a-261-merge-yes.md`).

## 3. #259 second independent review (this run wrote none of #259, the S9 commit or the fixes)
Verdict `site:pr259 loop/fix-q2-ch30-ch59@1d26d6e8 — FIXABLE (4 findings)`. 6 of the 8 earlier findings closed, 2 partly.
Report: review-log `8ed7e79a`, `reviews/loop/2026-12-25-loop-run-2041-review-259.md`; index `reviews/2026-12-25-loop-fix-q2-259-r2.md`.
- F1 (new in the fixes): ch59 calls Saulė "the central figure of the cosmological songs"; the source opened (Vīķe-Freiberga)
  says about 1,500 song types name her, but only a few hundred songs are cosmological and the sun is "a major point of
  reference" in them. "Most beloved of all" has no source.
- F2: ch30's opening still says the movement "broke the monopoly of priest and Sanskrit and caste" is "beyond doubt", against
  the chapter's own new "genuinely open" items (ruling 1(c)).
- F3: source logs out of step (ch59 still says S9 is "untouched"; ch30 credits Carman with a story from the Gale biography;
  log headers).
- F4: ruling 1(f) only partly met: the three Britannica entries still have no URLs. Britannica is blocked from every build
  session, so claims resting only on Britannica (S9; Chaitanya's dates; Tulsidas 1574 and "Bible of North India"; "the last
  pagan state in Europe") stay unchecked. Neither Rowell nor Urban, opened, says "last pagan state".
- Checks on `1d26d6e8`: 9/0/0 `--build`, verify 19/19, framework 51/51, GitHub 10/10 green; pending stays true on both chapters.
- **Quality brake (LOOP.md Bulk mode):** second failed review, so #259 leaves the batch and goes to Carter (STATUS → Needs Carter).

## Merged
#257 only, per item (Carter's yes). Not by class.
