# Carter, live, 2026-12-13 ~23:20 UTC: "optimize" → "The build loop"

Asked which thing to optimize (build loop / live site speed / museum on phones / finish the quotes fix now), Carter
picked **the build loop** (the recommended option: fewer wasted steps, lighter status files; handoff and rules only, no
live-site change).

Done in that session (rules only, `handoff/` on `staging/ready-line`):
- `handoff/LOOP.md` step 4: read only the decisions files newer than STATUS (156 files on 2026-12-13; older ones are folded).
- New LOOP.md section "Lean handoff files": caps for STATUS (~25 KB, was 460 KB), MERGEABLE (~20 KB, was 220 KB), CURRENT
  (~15 KB, was 88 KB). Older text moves word for word to `handoff/archive/`. The first run that writes STATUS does the
  one-time trim. Stale claim files get moved aside.
- New LOOP.md section "Fewer refused steps" (inferred from this day's refusals, B001).
- Three stale claim files (#144, #213, #191; all merged long ago) moved to `handoff/loop/_to_delete/`.
