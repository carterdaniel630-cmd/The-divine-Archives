# Reverse map of the build loop's own operation — first deliverable (2026-12-27)

Order: `handoff/claude-reverse-map-own-operation-2026-12-25.md` (Carter's order via atlas, 2026-12-25); census item 5
(`handoff/metamuse-census-2026-12-27.md`). This file is **the map only**: B, A (both crawls), the located gaps, the fix queue.
No process fix is made here. Fixes follow in the queue's order, under the usual gates. Atlas enters the gaps in the master gap
register under owner Claude; this file is not a competing register.

Written by build loop run 21:53 (2026-12-27). Every gap names the record or command it rests on. Where the cause is not in any
file, it says **inferred** or **cause not in the record**. Scope note: this run can see only this repository and its GitHub
records. Chat sessions, the scheduler's own logs and atlas's side are not visible here; gaps there are named as questions.

## B — the operation at THE STANDARD (written first)
1. **Pickup:** every note atlas/MetaMuse adds to `handoff/` gets a STATUS line the run it is first read, and keeps it until closed
   with a PR, a superseding note, a park or a Carter answer.
2. **Continuity:** the loop runs whenever there is unblocked work; a stop is itself recorded (when, why, who restarts it). Every
   run that starts leaves a write-back, even if it is only "stopped at step N because …".
3. **Status never stale:** every line in STATUS, MERGEABLE and CURRENT matches GitHub and `main` at the moment it is written;
   the In progress list holds only open work; caps in LOOP.md "Lean handoff files" are kept.
4. **Claim = evidence, same run:** a stated state (running, refused, green, merged, live) quotes the API field or command output
   it was read from, in that run. Times are read from the clock, not estimated.
5. **Review:** an independent review finds what a second independent review would find; the reviewer's accuracy is measured on
   a schedule (planted-error test), not assumed.
6. **Verification:** every source a claim rests on is opened by someone; when a build session cannot open it, the gap is named
   with who will open it and by when.
7. **Errors:** a defect the loop caused closes only with the structural change it led to (a check, a rule, a script).
8. **Allowance:** the files every run must read stay small; a run spends its allowance on the item, not on paging history.

## A — as it actually runs (both crawls)
Record crawl = what STATUS, MERGEABLE, CURRENT, replies and `reviews/runs.md` say. Work crawl = what git, GitHub's API and `main`
show. Checked this run, 2026-12-27 21:53–22:00 UTC (times from `date -u`).

| # | Station | Record says | Work shows | How checked |
|---|---|---|---|---|
| A1 | STATUS → In progress | #268, #272, #273 are open VR PRs | all three **merged 2026-12-26 18:46 UTC**, ~27 h before | `gh api repos/…/pulls/268` (and 272, 273): `merged_at` |
| A2 | STATUS → In progress | #291: "the VR loop is fixing [F1] (VR-LOCK 19:27)" | MERGEABLE and CURRENT (19:42) say F1 **fixed** `dbdd5628`, re-synced `2d454759` | the three files, this checkout `e105b6b7` |
| A3 | STATUS / MERGEABLE / payload | #298 Lighthouse re-run "refused 'already running' at ~21:55"; "the next run starts it" | attempt **2 already started 21:42:57** (attempt 1 failed 21:42:38); the STATUS commit is 21:51:37, so "~21:55" is after its own commit; attempt 2 finished **success** 21:56:09 with no one starting it | `gh api …/actions/runs/52174151652` (`run_attempt: 2`, `run_started_at`), `…/attempts/1/jobs`; `git log` |
| A4 | "As of" lines, `reviews/runs.md` | STATUS/MERGEABLE "As of ~22:00 UTC" | committed 21:51:37; runs.md lines out of time order (19:45 above 19:40, 19:30) | `git log -1 --format=%cI`; `git show origin/review-log:reviews/runs.md` |
| A5 | Continuity | no record of a stop | **no commit on any branch from 2026-12-21 04:13 to 2026-12-25 03:13 UTC** (~95 h); the VR run of 12-25 03:11 found the 12-21 04:13 VR-LOCK stale | `git log --all --since/--until`; commit subject "take VR-LOCK (12-21 04:13 lock stale)" |
| A6 | Write-back | MERGEABLE: run 19:08 (12-25) merged #250, #253 "that run left no write-back; recorded run 20:41 from GitHub" | two live merges had no record for ~90 min | MERGEABLE → Merged |
| A7 | Lean caps (LOOP.md) | "Needs Carter (open only, plus the last 10 answered)", "MERGEABLE … last 10 merged" | STATUS keeps ~30 answered Needs-Carter entries (one duplicated: "#259 third review" twice, lines 42–43); MERGEABLE keeps ~24 merged | STATUS.md, MERGEABLE.md this checkout |
| A8 | Review | #291 "0 findings" (run 18:57) | a second independent review (VR run 19:11) found F1 in its check; #259 passed rounds then failed with 4 findings (12-25); #268, #269 first reviews had findings | `reviews/runs.md` on `review-log` |
| A9 | Reviewer accuracy | auto-pass off since 12-20 (rolling 80% < 90%) | **last scored planted-error test batch: `review-test/2026-10`**; no batch planted or scored since. A station **is** named: AUDITOR.md §3 and the scheduled task "Divine Archives — auditor (weekly)" (its prompt: plant on the first run of each month, score on a later run). But every weekly audit on file since 10-25 was done by the loop or a live session, which do not plant; `reviews/runs.md` has no line from the scheduled auditor itself after its 10-07 usage-limit failure, and its latest run (12-23 10:51) failed the same way | `reviews/status.json`, `reviews/2026-12-25-audit.md`, `reviews/runs.md` on `review-log`; AUDITOR.md §3; `list_triggers` (read run 22:02) |
| A10 | Source checks | claims rest on opened sources | scheduled runs cannot open web pages without an approval nobody is there to give (#294 Attwood p. 164 waited for Carter's phone); Britannica pages unopenable from any build session (#259) | STATUS Needs Carter (answered #294 entry, #259 entry) |
| A11 | Refused steps | LOOP.md "Fewer refused steps": save a diff, go on | 45 "refused" mentions in 28 replies of 12-20…12-27; some refused work was saved as diffs (e.g. the 12-13 quotes and ch33 fixes, STATUS answered list); this run did **not** check each mention against a saved diff (UNVERIFIED) | `grep` over `handoff/replies/2026-12-2*.md` |
| A12 | Note pickup | (before 12-27) notes filed "noted" | some notes fell out of the queue until the 12-27 census | census gap 1, `metamuse-census-2026-12-27.md` |
| A13 | Allowance | LOOP.md caps STATUS 25 KB, MERGEABLE 20 KB, CURRENT 15 KB | each run also reads LOOP.md 16 KB and CLAUDE.md 22 KB; STATUS is at 24.8 KB (at cap) and its Needs Carter block is mostly answered history; ~100–170 commits a day on 12-25…12-27, many lock/unlock only | `wc -c`; `git log --since` counts |
| A14 | Locks | stale after 90 min | about 14 mentions of a stale lock taken over in 12-20…12-27 replies (one 3 h 24 min old); a stale lock costs the next run(s) up to 90 min | `grep -i "stale"` over replies |
| A15 | Repo identity | remote `…/the-divine-archives` | GitHub answers every push "This repository moved … `The-divine-Archives`" | `git push` output this run |

## Gaps (register vocabulary: missing / broken / out of order; owner Claude; station)
| Gap | Class | Station | From | Effect |
|---|---|---|---|---|
| G1 | **broken** | STATUS write-back | A1, A2, A7 | STATUS rewrites the newest Next entry but carries older In-progress and Needs-Carter lines forward unchecked, so merged work sits as "in progress" for a day and a reader cannot tell what is open. |
| G2 | **broken** | Claim = evidence (CI) | A3 | A CI state was reported ("refused", "next run starts it") from one HTTP error without reading `run_attempt`; the payload carried the wrong instruction to the next run. |
| G3 | **broken** | Timestamps | A3, A4 | Times in STATUS, MERGEABLE, payloads and runs.md are estimates written ahead of the clock, so the record cannot be ordered against git or GitHub. |
| G4 | **missing** | Continuity | A5 | No watchdog: a ~4-day stop left no record of when or why it stopped and nobody was told. Cause not in any repo file; the scheduler shows the weekly auditor's 12-23 10:51 UTC run **failed: usage limit reached** (`list_triggers` → last_run, read run 21:53), so inferred: the account's allowance ran out and every scheduled run failed silently until it reset. No repo record shows Carter was told (whether the scheduler's own failure notice reached him is not visible from here). |
| G5 | **missing** | Write-back on failure | A6 | A run can merge to `main` and end without a write-back; the record of a live change then depends on a later run noticing. |
| G6 | **broken** | Lean caps | A7, A13 | The caps are stated but not checked by any script, so they drift, and every run pays for the drift. |
| G7 | **broken** | Independent review | A8 | First reviews miss findings that second reviews catch (#291 F1, #259); there is no record of why each miss happened or what check was added (B7). |
| G8 | **broken** | Reviewer measurement | A9 | The station that owns the planted-error test (the scheduled weekly auditor) has left no record of a completed run since October, and the loop-run audits that stand in for it cannot plant; auto-pass is off with no route back. |
| G9 | **missing** | Source checks in unattended runs | A10 | No standing path for a source a build session cannot open: each case is improvised (Carter's phone, a live chat). |
| G10 | **broken** (to confirm) | Refused-step handling | A11 | Refusals are logged in prose across replies with no single list of what was refused, where the work was saved and who can do the step; whether every refused step was saved as a diff is unchecked. |
| G11 | **out of order** | Note pickup | A12 | Was: notes closed as "noted" before their asks were queued. Fixed in rule 12-27 (LOOP.md step 4); no check yet enforces it. |
| G12 | **broken** | Error closing | A1–A8 | Loop-caused errors (stale lines, missed findings, lost write-back) are corrected in the next write-back but none names a structural change; they close as "fixed" without B7. |
| G13 | **out of order** | Locks | A14 | Locks taken in a separate commit before the run knows it has work; a run that dies leaves 90 minutes of dead time. |
| G14 | **broken** (minor) | Repo identity | A15 | The clone URL in the loop's own prompt and checkouts is the old name; works today through GitHub's redirect only. |

Not checked this run (questions, not findings): the live site against `main` (build sessions cannot open it; Carter's phone or
Muse's crawler is the live check); chat-session continuity and memory; atlas-side records; token counts per run (no meter is
visible from a run).

## Fix queue (dependency order; each names the gap it closes)
1. **F-time (G3):** every time written to a handoff file comes from `date -u` in the same run; "~" estimates dropped. First,
   because every later check orders records by time.
2. **F-reconcile (G1, G2, G5):** a small script, `tools/loop-reconcile.js` (tools change, own PR): before write-back, list every
   PR number named in STATUS In progress / MERGEABLE and print its GitHub state (`merged_at`, head SHA, check runs incl.
   `run_attempt`); the run fixes any line that disagrees and pastes the script's output in its reply. At run start the same
   script also flags a merge on `main` that has no MERGEABLE entry (G5).
3. **F-caps (G6, A7):** the same script fails if STATUS/MERGEABLE/CURRENT exceed their caps or keep more than 10 answered /
   merged entries; the run moves the excess word for word to the archive (LOOP.md already says how).
4. **F-watchdog (G4, G13):** a heartbeat line in STATUS (last run start, from the clock) and, at Carter's choice, a check that
   tells him when no run has written for N hours. Needs Carter: it is a new scheduled job or Actions workflow.
5. **F-error-log (G12, G7):** a running list `handoff/loop/ERRORS.md` (loop-caused defects: found by, cause, structural fix or
   "open debt"), fed to atlas's register; each review miss (G7) gets an entry and, where possible, a check added to
   `tools/review-checks.js` or REVIEWER.md.
6. **F-refusals (G10, G9):** each refused step gets a one-line entry (what, which tool, saved where, who can do it); sources a
   build session cannot open get a standing "Carter's phone list" section in STATUS Needs Carter, batched.
7. **F-test-batch (G8):** to Carter: the scheduled weekly auditor is the named owner but has not completed a run on record since
   October (its 12-23 run failed on the usage limit); keep it as owner and watch it (F-watchdog), or name another station (a live
   chat session with him present). The loop cannot plant or score (KEY.md rule).
8. **F-url (G14):** update the clone URL in LOOP.md and, at Carter's choice, in the scheduled task's prompt. The prompt is
   Carter's; the loop does not edit it.

Steps 1–3 and 5–6 are doc or tool fixes the loop may build (pre-approved fixes, own branch and PR, reviewed like any other).
Steps 4, 7 and 8's prompt edit go to Carter.

## Review corrections (independent review, build loop run 22:02)
Report: `handoff/replies/2026-12-27-2202-loop-review-reverse-map.md`. Changed: A9, G8 (missing → broken) and fix 7 (the planted-error test
has a named owner, the scheduled auditor, which has not completed a run on record since October); G4's last sentence narrowed to what the
repo shows. Every other A-row was re-run and holds (details in the report).
