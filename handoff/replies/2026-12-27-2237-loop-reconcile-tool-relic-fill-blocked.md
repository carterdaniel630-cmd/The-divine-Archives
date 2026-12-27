# Build loop run 22:37 (2026-12-27; chained from run 22:28): loop-reconcile tool (PR #301); relic fill step 1 blocked

Times from `date -u`. Written 22:48 UTC.

## What this run did
1. **PR #301 `tools/loop-reconcile.js`** (branch `loop/loop-reconcile`, `d9e06184`, on `main` `eebdd728`): reverse-map fix queue
   steps 2–3. Checks every PR named in STATUS In progress and MERGEABLE's open sections against GitHub (merged_at, head, check
   runs, Actions runs with run_attempt), merges with no record (MERGEABLE, CURRENT, VR-STATUS and their archives), and the caps.
   Reports only. Tests `tools/test/loop-reconcile.test.js`.
2. **F-time rule** (fix queue step 1) and a "reconcile first" line added to `handoff/LOOP.md` step 7.
3. **Relic fill step 1 read and found blocked**: `handoff/replies/relic-fill-install-plan-2026-12-27.md`. Birmingham Qur'an: AUDIT
   HOLD stands until the real page images replace the generated writing; Aztec Sun Stone: Pass 1 HELD, no Vault home. All 81
   builds also need a port to the site's three.js (they load an old `three.min.js` the site lacks). Question (8) to Carter.
4. Write-back trimmed to the caps the new tool checks: one answered paragraph (STATUS) and the #274 Merged bullet (MERGEABLE)
   moved word for word to `handoff/archive/STATUS-to-2026-12-27.md` / `MERGEABLE-to-2026-12-27.md`.

## Notes read (each with its STATUS line)
- atlas `7126228c` (81 builds under `handoff/relic-fill/`): held; Next 0mm (3).
- Carter `decisions-2026-12-27-carter-1a-2a-300-299-merge.md`: merge yes #300/#299; the live session holds the claim.

## Checks on #301 (its own head)
- `node --test tools/test/loop-reconcile.test.js`: 4/4; `node --test framework/test/*.test.js tools/test/*.test.js`: 55 pass, 0 fail
- every `tools/verify-*.js` (19): pass
- `node tools/review-checks.js --base origin/main --build`: 10 passed, 0 failed; no build drift
- not visual: no browser check

## loop-reconcile output at write-back (run from the #301 worktree against this write-back)
```
sizes: STATUS 24073 / MERGEABLE 11756 / CURRENT 2862 bytes; answered 10; merged bullets 10
FLAGS (6):
  [pr-state] #300 STATUS: the line says green; on 09733714: lighthouse in_progress/null; run:Lighthouse (mobile performance) in_progress/null attempt 1
  [pr-state] #299 STATUS: the line says green; on 6a3a09d1: lighthouse in_progress/null; run:Lighthouse (mobile performance) in_progress/null attempt 1
  [pr-state] #299 MERGEABLE: head on GitHub is 6a3a09d1; the line names 86e90466, 38f804b0, da999f38, c6a09a03, 2c8dc08c
  [pr-state] #299 MERGEABLE: the line says green; on 6a3a09d1: lighthouse in_progress/null; run:Lighthouse (mobile performance) in_progress/null attempt 1
  [pr-state] #300 MERGEABLE: head on GitHub is 09733714; the line names 32c62e52, 2c8dc08c
  [pr-state] #300 MERGEABLE: the line says green; on 09733714: lighthouse in_progress/null; run:Lighthouse (mobile performance) in_progress/null attempt 1
```
The 6 flags left are #300/#299, under the live session's claim (`CLAIM-merge-300-299.md`): it re-synced them onto `eebdd728`
and their Lighthouse was running at 22:47. STATUS now names the new heads and says the "green" was on the old ones; their
MERGEABLE entries are the claim's to rewrite.

## Not done
No review this run (nothing waiting that this run wrote none of, besides #300/#299 already reviewed). Nothing merged by this run.
