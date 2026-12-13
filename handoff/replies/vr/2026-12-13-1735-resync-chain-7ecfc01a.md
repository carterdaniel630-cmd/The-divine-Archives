# VR loop — 2026-12-13 ~17:35 UTC: chain #212 → #213 → #210 re-synced onto main 7ecfc01a, local checks pass

Scheduled run (..WzTpWsFC). No VR-LOCK was present at start (the 16:12Z run had released it at 16:40); this run took it at
16:42Z. Did VR-STATUS Next 1. Carter was live part of the run (asked for an audit update and "what needs merged"; both
answered in the session, nothing decided).

## In plain words
The animal, fish and floor fixes are brought up to date with the live site again, twice: first onto the Alexandria fix, then
(when Newgrange went live mid-run) onto that too. Nothing in what they do changed. Local checks pass. Before they can go live
in order, another run has to confirm the update and GitHub's speed test has to finish green.

## What changed (merge-only, no conflicts, no shared files)
- `loop/vr-fauna-winding` (#212) `5c9b58a4` → `1e050f9a` (merge `fd2b66a4`) → **`ff73219b`** (merge `7ecfc01a`).
- `loop/vr-fish-under-water` (#213) `de99c586` → `c10c6ddc` → **`41fef70d`** (merge of the re-synced #212 each time).
- `loop/vr-floors-egypt` (#210) `d30218fb` → `f5f87c78` → **`d2992f75`** (merge of the re-synced #213 each time).
- `git diff d30218fb d2992f75` = exactly `main`'s change since `70000ded`: `docs/pilgrimage/sites/library-of-alexandria/site.js`
  (#218) and the six #219 Newgrange/registry/source-log files. No museum, tools or framework-code file.
- Why twice: #219 was merged at 16:55 UTC while this run was checking `f5f87c78`. `f5f87c78` → `d2992f75` touches only the
  six #219 files; `docs/museum`, `docs/museum.html` and `tools/` are byte-identical (`git diff --quiet`), so the browser checks
  below carry over.

## Checks (worktree of the PR branch, browser checks one at a time)
- On `d2992f75`: full build order, no diff. Verify 19/19. Framework tests 51/51. `review-checks.js --base origin/main --build`:
  9 passed, 0 failed, 0 warnings.
- On `f5f87c78` (museum identical to `d2992f75`): `museum-baseline.js`: 0 errors; draw calls hall 38, Bronze Age corridor 82,
  Egypt 64 (same as the 16:50 run); JS heap 60 MB. `xr-entry-check.js`: all 10 sections ran to the end, 151 ok, 0 FAIL, 0 script
  errors, VR entry hidden without WebXR. (Earlier replies say "201 ok"; this log counts 151 `ok` lines. Not investigated; the next
  run may compare logs. No section failed.)
- Not re-run: `ground-check.js` and `fish-check.js` (museum code unchanged since the 16:50 run's passes on `d30218fb`).
- GitHub on the final heads: guard, checks, links, verify green; test, runtime, Lighthouse still running at write-back. Not
  waited for (lock not held while waiting).

## Not done
- No delta check (this run re-synced, so it may not). No merge (VR loop never merges).
