# Build loop run 14:42 — review #317, build #318 (ch80)

Written 2026-12-28 14:55 UTC, from `date -u`. Scheduled run; lock taken 14:42, released at the end of this write-back.

**Queue read:** STATUS → Next 0no; one Carter ruling since 14:00 (`decisions-2026-12-28-carter-1a-315-merge-yes.md`, 14:29) with the live session's `CLAIM-merge-315.md` (14:29, under 3 h): #315, its branch, `main` and #315's STATUS/MERGEABLE lines left alone. No new MetaMuse/atlas note. Weekly audit not due (`reviews/2026-12-25-audit.md`).

**Batch (review first, then one build):**
1. **Reviewed #317** (`loop/weak-sources-ch83`, wrote none of it): automatic checks green on `91a84061` (build no drift; review-checks --base origin/main --build 10/0/1 warn; Wikipedia 0%; every verify script; 51/0; phone 390 0 script errors). All three new pages opened (the first page-reader try was refused, permission unanswered; the second opened them) and support the chapter. One §5 fix, source log only: three quotes labelled as the cited *Encyclopedia of World Biography* entry are from the same page's *Encyclopedia of Occultism and Parapsychology* entry; re-quoted from the cited entry (`6fc8395d`). 0 open findings. Report `reviews/loop/2026-12-28-loop-run-1442-review-317.md`, index `reviews/2026-12-28-loop-review-317.md`, `reviews/runs.md` line; review-log `5147e6f1` (confirmed by ls-remote). PR comment posted.
2. **Built #318** (`loop/weak-source-ch80` `d74975e2`): ch80's NWE "Battle of Karbala" replaced by Calmard, *Encyclopaedia Iranica* (Abbas) and Qutbuddin, *Encyclopedia of Religion* (Zaynab), both opened, quotes in the log; no claim changed. Flag kept for Carter: Calmard gives Abbas's death fetching water as "most traditions"; the chapter's opening says it plainly. Local green (same checks; phone 390 0 script errors).

**Reconcile** (`tools/loop-reconcile.js` from main; not on this branch): flags were caps (STATUS 25959 > 25600: trimmed to 24 KB, 0no and two answered entries moved word for word to the archive), #317's head and Lighthouse (lines updated), and #315 (left alone: live session's claim).

**GitHub at write-back:** #317 `6fc8395d` all green but Lighthouse in progress; #318 checks starting. Neither waited for (lock not held while waiting).

**Next:** review #318 (not this run); read #317's Lighthouse; ch75 still needs a page for "shaman" reaching Europe through Russian.
