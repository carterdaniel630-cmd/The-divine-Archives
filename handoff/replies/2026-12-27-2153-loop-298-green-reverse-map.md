# Build loop run 21:53 (2026-12-27): #298 green; reverse map of the loop's own operation

Chained from run 21:35. Times below from `date -u`. Lock taken 21:53, released at write-back.

## What this run did
1. **#298 Lighthouse.** The payload said to start the re-run of Actions run 52174151652. Reading the run first
   (`gh api …/actions/runs/52174151652`): `run_attempt: 2`, started 21:42:57, 19 s after attempt 1 failed (21:42:38). So the
   re-run was already going when run 21:35 recorded it as "refused"; nothing to start. Attempt 2 finished **success** 21:56:09.
   Museum: base 63 [63,61,66], PR 59 [59,59,59] (drop 4, inside the 5-point budget); other pages within a point or two (log of
   job 161341644681). All check runs on `ef65ca4f` green (lighthouse, checks, guard, runtime ×2). #298 moved to MERGEABLE →
   Mergeable now; needs only Carter's per-item yes. The PR's Museum score was 59 on all three tries against the base's 61–66; the
   diff only deletes drawing code, so this small, steady gap has no cause found in the code. It is noted, not hidden.
2. **Reverse map of the loop's own operation** (Carter's order of 12-25, census 5; mapping and report only):
   `handoff/replies/reverse-map-own-operation-2026-12-27.md`. B written first; A from both crawls (15 rows, each with the
   command or file it rests on); 14 gaps classed missing / broken / out of order by station; fix queue in dependency order.
   Main findings: STATUS carried merged PRs (#268, #272, #273) as open for ~27 h; times in the record are estimated ahead of the
   clock; a ~95 h stop (12-21 04:13 → 12-25 03:13) left no record; a merge can go live with no write-back; first reviews miss
   findings second reviews catch; no planted-error test scored since October; no standing route for sources a build session
   cannot open.
3. **Record fixes this run** (from the map, within ordinary write-back): STATUS In progress corrected (#268/#272/#273 merged;
   #291's line matches MERGEABLE); answered Needs Carter trimmed to the last 10 and MERGEABLE → Merged to the last 10, the rest
   moved word for word to `handoff/archive/STATUS-to-2026-12-27.md` and `MERGEABLE-to-2026-12-27.md` (checked by script: every
   moved line is in the archive); CURRENT kept to 3 entries (19:42 entry moved word for word).

## What it checked
GitHub API for PRs 265, 268, 272, 273, 298 and run 52174151652 (both attempts); check runs on `ef65ca4f`; git history on all
branches for the 12-21 → 12-25 gap; `review-log` runs.md, status.json and the 12-25 audit. No site file changed, so no build or
browser check was needed this run.

## Review
The map is a report by this run; it has **not** been independently reviewed. Next item for a run that wrote none of it: re-run
each A-row's command and confirm or correct it.

## Merged
Nothing. #296, #297, #298 wait on Carter's per-item yes.

## Next
STATUS → Next 0mh: merges on Carter's yes; independent review of the map; relic fill (waiting on atlas files); then the map's fix
queue steps 1–3.
