# Graphify wired in — merged push, 2026-10-26 (Carter's approval in chat, 22:51 ET)

Staging only. Never main, never live.

## What this push changes (2 files)
1. `handoff/LOOP.md` — SURGICAL MERGE into tonight's live LOOP.md (head 3d85133c):
   adds the "Graph refresh — every run, every commit (Carter 2026-10-17)" section and its
   two references (run step: follow Graph refresh before touching code; commit step: next
   run's refresh picks up code changes). NOTHING else changed — the Oct 24-25 lock rules,
   reviewer/auditor saving, and claims sections are preserved word for word.
   (The Oct 17 prepared LOOP.md was NOT pushed: it predated those improvements and would
   have reverted them. Diff of merged vs live = only the Graphify lines, verified Oct 26.)
2. `.github/workflows/graphify.yml` — the Oct 17 prepared workflow, still clean against
   live: triggers extended to main + staging/ready-line + loop/**; only main publishes
   to the `graph` branch; staging/loop pushes build the graph as a check (artifact, no
   publish). YAML validated.

## Why it took a week
The Oct 17 push was blocked twice (403, GitHub App lacked contents:write). Carter ruled
not to force it and left it for Claude to do from his side; the loop never picked it up
and then its tokens ran out. Carter approved this merged push directly on 2026-10-26.

## What remains
- One real loop run with the refresh rule, after the loop returns Sat Oct 31 ~3:59 PM ET,
  confirming `graphify --update` works in-session.
