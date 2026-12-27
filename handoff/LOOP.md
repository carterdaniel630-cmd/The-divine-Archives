# The build loop — continuous pickup (Carter 2026-10-17)

Carter's ruling, 2026-10-17 16:30: "automate it, but it should be a loop … as soon as one thing is done, the
other thing is picked up … there should be no downtime in terms of waiting."

Every run of the scheduled task **Divine Archives build loop** follows this file. Each run is a fresh session
with no memory of the last one: the repo is the memory.

## One run, start to finish
1. **Attach and clone** `carterdaniel630-cmd/the-divine-archives` (push access), branch `staging/ready-line`.
   Read `CLAUDE.md`, then this file.
2. **Halt check.** If `handoff/HALT` exists, stop at once: no writes, no next run.
3. **Lock check.** If `handoff/loop/LOCK` exists and its timestamp is under 90 minutes old, another run is working:
   stop, with no next run. Older than that is stale: overwrite it. Otherwise write `handoff/loop/LOCK` (current
   time, one line), commit and push it. If the push is rejected because someone pushed first, pull and re-check.
   **Never hold the lock while waiting** (for CI, Lighthouse, Carter or anything else). The 2026-10-17 stall came
   from a run that waited holding the lock and then ended, so later runs stood down for hours. If your item has to wait:
   - write what it is waiting for in STATUS;
   - release the lock;
   - go on to the next highest-value item, or chain.
   A later run picks the waiting item back up once its condition is met.
4. **Read the queue, newest first:**
   - `handoff/manifest-v2.md` and any Items added since `handoff/replies/STATUS.md` was last written;
   - Carter's rulings: the `handoff/decisions-*.md` files committed after STATUS was last written
     (`git log --since="<STATUS's last commit time>" --name-only -- 'handoff/decisions-*'`). Older ones are already
     folded into STATUS; open one only when STATUS points to it. Fold the new ones' actions into STATUS → Next so the
     ruling is never lost when STATUS is overwritten;
   - `STATUS.md` → Next;
   - `handoff/claude-ready-line.md` order.
   Newest Carter ruling wins. Pickup order every time: finish anything in progress → audit → fold → rebuild better.
   **Every MetaMuse/atlas note counts (Carter 2026-12-27, `decisions-2026-12-27-carter-metamuse-notes-count-shop-storefront.md`):**
   every note MetaMuse/atlas adds to `handoff/` (commissions, addenda, fixes, bundles, nudges, "awareness" notes) is work to pick up.
   When a run first reads one, STATUS gets a line for it (folded into Next with its place / done with PR / superseded by / parked /
   to Carter), and it keeps that line until closed. "Noted" or "no queue change" never closes a note: an awareness note is still read
   for any build ask in it. Census of everything up to 2026-12-27: `handoff/replies/BACKLOG.md` (to 11-29) and
   `handoff/metamuse-census-2026-12-27.md` (after).
5. **Do ONE bounded item, or a batch under "Bulk mode" below** (Carter 2026-12-13): the highest-value item in Next that needs no Carter approval to do, ranked by
   `handoff/decisions-2026-10-17-priority-by-value.md` (Carter: "priority … most high value outcomes"), not by
   list order. Keep STATUS → Next sorted by that value. Bounded means about one
   PR's worth of work, correct and verified. A smaller correct piece beats a larger unverified one. Gated items
   (below) can still be prepared: research, drafts, specs. Only the gated action itself waits. Before touching code, follow Graph refresh below — never work from a stale map.
6. **Verify** exactly as `CLAUDE.md` "Quality bar" says:
   - full build order;
   - every `tools/verify-*.js`;
   - `node --test framework/test/*.test.js`;
   - `node tools/review-checks.js --base origin/main --build`;
   - a headless browser check of anything visual.
   Never push red.
7. **Write back**:
   - **times from the clock** (reverse map F-time, G3): every time written to a handoff file, payload or `reviews/runs.md`
     comes from `date -u` in the same run; no "~" estimates, no time written ahead of the clock;
   - **reconcile first** (reverse map F-reconcile/F-caps, once `tools/loop-reconcile.js` is on `main`, PR #301): run
     `node tools/loop-reconcile.js`, fix every line it flags from the API output it prints, and paste its output in the reply;
   - one dated reply in `handoff/replies/`;
   - overwrite `handoff/replies/STATUS.md` (done / in progress / next / needs Carter);
   - remove `handoff/loop/LOCK`.
   Then commit and push to `staging/ready-line`.
   **Reviewer and auditor saving (Carter's option A, `decisions-2026-10-24-batch-six.md` 4):** the scheduled reviewer
   and auditor save nothing themselves, so the loop does it.
   - **Every independent review** a run writes is also filed on the `review-log` branch: the report copied unchanged
     into `reviews/loop/`, its verdict line (id `site:pr<N>`, branch@sha, findings, path of the copy) under PASSED /
     FIXED / NEEDS CARTER in a dated index `reviews/YYYY-MM-DD-loop-<topic>.md` with `Batch:`, `Reviewed:`, `Covers:`
     and `Summary:` lines (the shape of `reviews/REVIEWER.md` §7, so the auditor's sampler reads it), and one line
     at the end of `reviews/runs.md` (`YYYY-MM-DD HH:MM UTC reviewer loop <PR> <passed/fixed/need Carter>`). Push
     `review-log` (never `main`) and confirm with `git ls-remote`. Back-filled 2026-10-25:
     `reviews/2026-10-25-loop-reviews-catchup.md` (16 loop reviews, 2026-10-17 → 2026-10-25).
   - **The weekly audit:** the first run on or after each Wednesday (or any run, if no `reviews/*-audit.md` is dated in
     the last 7 days) does `reviews/AUDITOR.md`'s weekly steps, by a run that wrote none of the sampled items: the
     blind re-review of §2 (sample drawn before reading verdicts), coverage of PRs merged since the last audit, and the
     scorecard and report of §4, saved the same way. It counts as that run's one item (value 6, after live-site
     merges). The monthly planted-error test (§3) is **not** done by the loop: scoring it means opening `KEY.md`, which
     no run ever opens. While no test batch is scored, say so in the report; change `reviews/status.json` only as §4b allows.
   **Claims:** a chat session working beside the loop writes `handoff/loop/CLAIM-<what>.md` (time, what, which
   branches to leave alone). It is not a lock: runs keep working, but skip that item and don't push to the branches it
   names until the file is gone. A claim over 3 hours old is stale.
8. **Chain.** If `STATUS.md` → Next still has an item that needs no Carter approval, start the next run right
   away (fire this same scheduled task). Do not wait for the hourly backstop.

## Bulk mode (Carter 2026-12-13, `decisions-2026-12-13-carter-a-bulk-builds.md`)
"Start taking things in bulk where applicable, relevant and available … maintain multiple builds with auditing in place. I'll
verify before going live … polish passes as well."
- **Batch:** a run takes up to **4** independent items, highest value first, that need no Carter answer to build: fixes,
  polish passes, and builds Carter already commissioned or said build-yes to (BACKLOG P1/P4, VR-STATUS D-items). Items in a
  batch must not touch the same files. A new idea nobody commissioned is not "available": it goes to Carter.
- **One item = one branch, one worktree, one PR.** Builders may run in parallel (one subagent per item, each in its own
  worktree). Each head gets the full step-6 verification on its own. Headless browser checks run **one at a time** (the
  renderer holds 1–3 GB; parallel runs have crashed Chromium).
- **Auditing in place:** no item is listed in MERGEABLE until a run that wrote none of it has reviewed it (Merging 1) and filed
  the review on `review-log`. Runs alternate: when built-but-unreviewed PRs are waiting, a run's batch is a **review batch**
  (up to 4 PRs it wrote none of) before it builds more. Keep at most **8** loop PRs open and unreviewed; past that, review only.
- **Quality brake:** an item that fails review or verification twice leaves the batch and goes to STATUS → Needs Carter. If a
  review batch finds open findings in 2 or more of its items, the next build batch drops to 1 item until a batch passes clean.
- **Carter verifies before live:** merges stay per item; ask them as one batch list in one notification, with a screenshot or
  preview link for anything visual.
- Holding the lock while building a batch is fine; still never while waiting.

## Lean handoff files (Carter 2026-12-13, live: "optimize" → the build loop)
Every run starts by reading STATUS, MERGEABLE and CURRENT, so their size is paid on every run. On 2026-12-13 they were
460 KB, 220 KB and 88 KB: too big to read in one go, so runs spent their first steps paging through history.
- **Caps:** STATUS about 25 KB, MERGEABLE about 20 KB, CURRENT about 15 KB.
- **What stays:** STATUS keeps the "As of" line (this run only), In progress (open items only), Next (the newest "Now"
  entry plus any older entry that still has an open item, rewritten into it), Parked, Needs Carter (open only, plus the
  last 10 answered). MERGEABLE keeps open and waiting items plus the last 10 merged. CURRENT keeps the latest 3 entries.
- **What moves:** everything else moves word for word, newest first, to `handoff/archive/<FILE>-to-YYYY-MM-DD.md`
  (for example `handoff/archive/STATUS-to-2026-12-13.md`), with a one-line pointer to it at the foot of the file. That
  is a move, not a deletion: nothing is dropped, and git history keeps every version.
- **"As of" lines:** the newest run's line only, not a chain of "Earlier:" lines. The dated reply is the history.
- **When:** the first run that writes STATUS after this section was added does the one-time trim, as its first write-back
  item, checking by script that every line removed is in the archive file. After that, every write-back keeps the caps.
- **Claims:** a run that finds a `handoff/loop/CLAIM-*.md` over 3 hours old moves it to `handoff/loop/_to_delete/`
  and notes it in its reply.

## Fewer refused steps (inferred from 2026-12-13 runs, B001)
The session's safety check refuses some steps. Inferred from the refusals so far (not documented by the check
itself), long mixed commands get refused more often. To lower the odds:
- run commits and pushes as their own short commands, not chained after edits, builds or file links;
- don't link `node_modules` into a worktree: the checkout has none, and the tools run without it (checked 2026-12-13);
- when a step is refused, never retry it another way. Save the work as a diff in `handoff/previews/<item>/`, say so in
  STATUS, and go on to the next item.

## Graph refresh — every run, every commit (Carter 2026-10-17)

The code map must always match the code. A stale map is not acceptable.

- **Every run, at run start** (after attach/clone): run `graphify update .`. That is incremental — it re-extracts only new or changed files, so it is cheap. The session's local `graphify-out/` then matches its checkout.
- **Freshness check.** If `graphify-out/` is missing, or the checkout is newer than the local map, run a full `graphify extract . --code-only` plus `graphify cluster-only . --no-label` before touching code.
- **If the CLI is missing:** SessionStart already tried to install it (see `tools/graphify-session.sh`). If it still cannot be installed, read `graphify-out/GRAPH_REPORT.md` for the code map and say so in STATUS — do not pretend the live query tools worked.
- **Every commit that changes code** is picked up by the next run's refresh. No separate publish step per commit.
- **Published graph.** `.github/workflows/graphify.yml` rebuilds the published graph on push to `main` and publishes it to the `graph` branch. On push to `staging/ready-line` or `loop/*` branches it builds the graph as a check (artifact upload, no publish), so a broken graph is caught before it reaches main.
- **Never open any file named `KEY.md`.** (Also in Never, below — repeated here because the graph tools must never index answer keys.)

## When the loop stops by itself (and tells Carter)
- Everything left in Next needs Carter's approval. Write the batch of decisions in `STATUS.md` → Needs Carter, send
  one notification, and do not chain. The hourly backstop then only checks for a new Carter ruling or Muse item,
  and starts work only when one exists.
- The same item fails verification in two runs in a row. Stop, describe it in STATUS, and notify.
- `handoff/HALT` exists.

## Merging (Items 22 and 25: per item, Carter approves each one)
PR #59 (site batch A) was merged on 2026-10-17 under Items 21/24. From now on a run may merge an item only when
ALL of these hold for one exact commit (the "candidate"):
0. The item is listed as mergeable in `handoff/replies/MERGEABLE.md`, AND Carter's yes covers it in one of two ways:
   - **per item:** a Carter approval for **that specific item** is recorded in a `handoff/` decisions or order file; or
   - **by class** (Carter's "b", 2026-11-01, `decisions-2026-11-01-carter-b-a-a.md` 1, adopting
     `loop-speed-order-2026-10-31.md` §3): the item is only (a) a flip of content already reviewed in substance,
     (b) a fix from an audit list Carter already approved (e.g. `audit-fixes-2026-10-25.md`), or (c) a typo, label or
     honesty-wording fix. Say in MERGEABLE which class and why.
   **Never by class, always per item:** new builds (chapters, rooms, games, features, exhibits, pages), verdict pieces
   (finished relics, chapters, videos), anything a review flagged that went to Carter, anything religiously sensitive or
   touching a sacred object or restricted site, every armory round, and clearing a pending tag. If in doubt, it is
   per item. Carter can revoke the class yes at any time; a revocation in any `handoff/` file wins at once.
   A general "merge as we go" is still not approval.
1. **Independent review.** The run doing the review wrote none of the candidate's site changes (`docs/`,
   `tools/`, `framework/`, `.github/`). It reviews `origin/main...candidate` against `reviews/REVIEWER.md` §3–§4,
   with zero open findings, and writes the report to `handoff/replies/`.
2. **Every GitHub check on the candidate is completed and green**, Lighthouse included. A cancelled or flaky check
   is re-run and waited for; it is never assumed green. Wait without holding the lock (step 3).
3. **The local checks pass**:
   - full build order;
   - `review-checks.js --base origin/main --build`;
   - every verify script and test;
   - a headless phone-size check of every changed page and game.
4. **Nothing in the site diff needs a separate approval**: no new chapter, room, game or feature; no cleared
   pending tag; nothing religiously sensitive.
5. **Commits after the candidate touch only `handoff/`.**

Then:
- merge by fast-forward (rebase the item's branch onto `main` first if needed, and re-run checks 2–3 after a rebase);
- **several approved items waiting at once:** stack them (merge each branch into the next with a merge commit, in
  the order they'll go live) so every candidate already contains the ones before it. Then checks run once per head
  and the items fast-forward back to back, instead of each merge sending the rest back for a fresh sync and another
  full round of checks. The stacking merge must add only already-reviewed diffs; say so in the reply;
- watch the deploy finish;
- update `handoff/CURRENT.md`;
- move the item to "Merged" in MERGEABLE;
- notify Carter in plain words.

If any condition fails, do not merge: write in MERGEABLE what is still missing and keep working other items.

## Never, in any run
- Merge anything except as "Merging" above allows; push to `main` other than that fast-forward; or change the live site any other way.
- Delete files, branches or data without Carter's go-ahead (moving into `_to_delete/` is fine).
- Publish or clear content, or add new features, games or rooms without approval.
- Touch money, accounts, credentials, DNS, the domain or Cloudflare.
- Build parked or on-hold items.
- Open any file named `KEY.md`.
- Write model names in files or commits.

## Carter's controls (phone)
- **Pause:** tell Claude "halt the loop". That adds `handoff/HALT`.
- **Resume:** "resume the loop". That removes it and starts a run.
- **See where it stands:** `handoff/replies/STATUS.md`. Muse reads the same file.
