# Reviewer scorecard

Kept by the auditor (`reviews/AUDITOR.md` §4). One row per audit run; earlier rows are never removed.

| Date | Items re-reviewed | Agreed | Planted errors | Caught | Accuracy |
|---|---|---|---|---|---|
| 2026-10-05 | 2 (ch75, ch79; 28 source–claim pairs) | 2 | 0 scored (9 planted in review-test/2026-10, scoring pending) | — | 100% |
| 2026-10-05 (scoring) | 0 | — | 9 (review-test/2026-10) | 9 | 100% |
| 2026-10-11 | 6 (ch71, ch69, ch60, ch82 ×2, site:quality-bar) | 6 | 0 (no batch this run) | — | 100% |
| 2026-10-25 | 16 (ch08, 15 site items from 15 reports) | 15 | 0 (no batch this run; the loop does not plant or score) | — | 94% |
| 2026-10-31 | 10 (10 site items from 10 reports) | 10 | 0 (no batch this run; the loop does not plant or score) | — | 100% |
| 2026-11-07 | 20 counted of 21 drawn (site items from 21 reports; pr113 not counted, source unreachable) | 17 | 0 (no batch this run; the loop does not plant or score) | — | 85% |
| 2026-11-14 | 17 (site items from 17 drawable reports, 2026-11-08 → 2026-11-14) | 16 | 0 (no batch this run; the loop does not plant or score) | — | 94% |
| 2026-11-22 | 47 counted of 49 re-reviewed (one per merged PR; #161/#163 had no review). Comparison done 2026-11-28 | 29 | 0 (no batch this run; the loop does not plant or score) | — | 62% |
| 2026-11-28 | 3 (#189, #190, #191) | 3 | 0 (no batch this run; the loop does not plant or score) | — | 100% |
| 2026-12-13 | 26 (one per reviewer report, 2026-11-29 → 2026-12-13; +3 coverage re-reviews not counted) | 19 | 0 (no batch this run; a live session does not plant or score) | — | 73% |
| 2026-12-20 | 20 (one per reviewer report, 2026-12-13 → 2026-12-20; +1 coverage re-review not counted) | 17 | 0 (no batch this run; the loop does not plant or score) | — | 85% |
| 2026-12-25 | 18 counted of 19 drawn (one per reviewer report after the 2026-12-20 audit; review-238-blocked gave no verdict) | 18 | 0 (no batch this run; the loop does not plant or score) | — | 100% |

## Caught by error type (planted-error test batches)

| Batch | Fake source | Wrong date | Number | Lens | Contested | Pending tag | Proof word | Sensitivity |
|---|---|---|---|---|---|---|---|---|
| review-test/2026-10 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 2/2 |

## Rules

- **Accuracy** = (agreed + planted errors caught) ÷ (items re-reviewed + errors planted). A run with nothing
  re-reviewed and nothing planted is "n/a" and does not count.
- **Rolling accuracy** = the same sums over the last 3 counted runs.
- **Auto-pass is suspended** if the rolling accuracy falls below **90%**, or the reviewer misses **any** planted
  fake source or sensitivity error, or a test batch is void. Everything then goes to Carter.
- **Auto-pass comes back** only when a fresh test batch, scored after the cause was fixed (a better prompt, a
  stronger setting, a new automatic check), reaches 90% or more with no missed fake source or sensitivity error.
- **Baseline first:** auto-pass stays off until the first test batch has been scored.
- The current state is in `reviews/status.json`, which the reviewer reads at the start of every run.
