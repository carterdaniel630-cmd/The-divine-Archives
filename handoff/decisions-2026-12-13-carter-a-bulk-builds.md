# Carter, live, 2026-12-13 ~17:30 UTC: "a." + bulk builds with auditing, polish passes

Given in VR loop session ..WzTpWsFC.

## 1. "a." — tidy the build loop's Needs Carter list
Asked: "a) the next build-loop run tidies that list and sends you only the open questions as one batch (recommended); b) leave
it." **a.** The next build-loop run (first item, before other work): strike every Needs Carter entry already answered (cite
the decision file), check each remaining one against `main`, the PR list and `handoff/decisions-*`, and send Carter one
notification with only the genuinely open questions, each as one question with short labelled options and a recommendation.

## 2. Bulk builds (Carter's words)
"also start taking things in bulk where applicable, relevant and available.. you've gotta be able to maintain multiple builds
with auditing in place. I'll verify before going live. there are dozens of locations, relics, characters, games and chapters to
build we need to get it done. polish passes as well"

### Reading (recorded as LOOP.md "Bulk mode"; VR-LOOP.md points to it)
- **Batches, not single items.** A run takes a batch of independent items that are available (needs no Carter answer to
  build, not parked, not claimed) and relevant (highest value first). Each item still gets its own `loop/<name>` branch, its own
  worktree and its own PR, and each is verified to the CLAUDE.md quality bar on its own head. Nothing is merged together.
- **What counts as approved to build:** items Carter already commissioned or said build-yes to (BACKLOG P1 and P4 rows,
  VR-STATUS D-A/D-B/D-C and his walk items), fixes, and polish passes on what exists. This message is his go to build those in
  bulk. It is not a build yes for new ideas nobody commissioned: those still go to him first.
- **Polish passes** are items in their own right (visual, motion, sound, text, speed), held to "fix the real cause".
- **Auditing stays in place:** every item gets an independent review by a run that wrote none of it, before it is listed as
  mergeable. Runs alternate build batches and review batches. The weekly audit samples batch items like any others.
- **Carter verifies before going live:** merges stay per item (LOOP.md Merging), but are asked in one batch list per
  notification, with a picture or preview for anything visual.
- **Unchanged:** sourcing standard and pending tags on every new chapter, relic, character and location; anything religiously
  sensitive, a sacred object, a restricted site or a holy site's new page → Carter; no deletions; no money, accounts, DNS,
  domain or Cloudflare; KEY.md never opened; no model names.

## Conflict flagged to Carter (CLAUDE.md: the stricter rule wins until he says otherwise)
CLAUDE.md "Pacing" says "one chapter (or one clearly bounded piece of work) per task". Read together with this ruling: each item
is still one chapter or one bounded piece on its own branch and PR; a run now does several. Asked whether to update CLAUDE.md's
wording to match.

## 3. Carter, ~17:35 UTC: "a" (to both follow-ups)
Asked: "1. Scheduled tasks: a) update both tasks' instructions to work in batches (recommended) · b) leave them. 2. Project
rules: a) update CLAUDE.md's pacing line (recommended) · b) keep it." Carter: **"a"**, read as a to both.
- Done: both scheduled tasks' prompts now say "batch under LOOP.md Bulk mode" (VR loop and build loop, ~17:31 UTC).
- Done: PR #221 `loop/claude-md-bulk-pacing` (CLAUDE.md pacing line, docs only). Merges on Carter's per-item yes after an
  independent review (rules file, so per item).
