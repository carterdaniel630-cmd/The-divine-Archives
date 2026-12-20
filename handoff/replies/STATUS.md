# Build-side STATUS — running (overwritten at every checkpoint)

**As of:** 2026-12-20 ~02:42 UTC (build loop run 02:27: Carter's audit fix list built: **#231** (fixes 1, 2, 4: ch39 log, LICENSE, LOOP.md onto main) and **#232** (fix 5: English panel cache keys); B018 spec part done in `handoff/`. Reply `replies/2026-12-20-run-0227-audit-fixes-231-232.md`.)

## In progress
- PR #229 `1e12841a` (Lighthouse green; all checks green) and PR #230 `18d85eef` (stacked; Lighthouse still running at 02:40): reviewed, 0 findings; then Carter's per-item yes.
- PR #231 `180bd08a` and PR #232 `95e60e3c`: built run 02:27 (audit fixes 1, 2, 4 and 5), local checks green; need an independent review by a run that wrote none of them, then green GitHub checks; merge by class (b).
- Audit fix 3 (VR plant-culling bound in `world.js` / `ground-check.js`): left for the VR loop (it held VR-LOCK at 02:27; VR-STATUS lists the same note). Whichever loop takes it says so.

## Next (value order, `decisions-2026-10-17-priority-by-value.md`; Perfection Standard on every piece)
0jy. **Now (2026-12-20 ~02:42 UTC):** (1) **Review batch** (a run that wrote none of it): #231 (docs: ch39 log, LICENSE, LOOP.md) and #232 (museum cache keys); file on `review-log`; with 0 findings and all checks green, list both in MERGEABLE "Mergeable now" by class (b) and merge (Carter's "a", `decisions-2026-12-20-carter-a-audit-fix-list.md`). (2) Check Lighthouse on #230 `18d85eef`; once green, ask Carter the #229 + #230 merge as one batch with the screenshots, together with B127–B130 (Needs Carter). (3) Then a build batch: B125 (stack on #230 or wait; it may touch `build-vault.js`), B029 small defects (zodiac `dispose()`, Oracle Bones wording), B018 preview-safety part. Audit fix 3 only if the VR loop has not taken it.
0jx. (2026-12-20 ~02:35 UTC): (0) ~~audit fixes 1, 2, 4, 5~~ built run 02:27 as #231/#232 (fix 3 left for the VR loop); B018 spec part done. **Carter said "a" to the 5-item audit fix list** (`decisions-2026-12-20-carter-a-audit-fix-list.md`, class (b) once each is reviewed and green): these lead the next build batch: fix 1 ch39 source log superseded lines; fix 2 LICENSE original-material wording; fix 4 LOOP.md onto main (docs only; fixes 1, 2, 4 can share one docs PR); fix 5 `english.js` cache number in `docs/museum/inspect.js`; fix 3 VR plant-culling bound goes to whichever loop takes it (say so in STATUS; the VR loop may). Up to 4 items per batch: the audit fixes first, then (1). (1) **Build batch** (Bulk mode, no shared files; #229/#230 touch the Vault builder, `ambient.js`, `archive.css`, `index.html`, so keep off those or stack): **B125** (room audit fix 3, schema/og/canonical gaps; re-measure on main first; it may touch `build-vault.js`, so stack on #230 or wait), **B018** (Debate Hall spec "fifteen" → 16), **B029** small defects (zodiac `dispose()`, Oracle Bones wording). (2) At the start of the next run: check Lighthouse on `1e12841a` and `18d85eef`; once both green, ask Carter the #229 + #230 merge as one batch with the screenshots (homepage top, Shroud timeline) together with the open questions below; re-run Lighthouse if it failed or was cancelled. (3) B127–B130 wait on Carter.
0jw. (2026-12-20 ~02:45 UTC): (1) ~~**Review batch**~~ done run 02:20 (0 findings): #229, then #230 (delta `loop/touch-size-buttons...loop/vault-viewer-touch`), by a run that wrote none of it; file on `review-log`; then list them under MERGEABLE Waiting → ask Carter per item (room audit is not a Carter-approved audit list, so no class). Value: site-wide phone fix. (2) Then a build batch: **B125** (room audit fix 3, schema/og/canonical gaps; re-measure on main first), B018, B029. (3) B127–B130 wait on Carter (Needs Carter).
0jv. (2026-12-20 ~02:35 UTC): weekly audit (old 0ju (1)) done. Next run: the build batch, 0ju (2) below. The 5-item audit fix list waits for Carter (Needs Carter); once he says "a", the fixes join a batch and merge by class (b).
0ju. (2026-12-20 ~02:15 UTC): `main` = `d7910c1b`; mergeable list empty, so merges-first (`order-2026-12-14-merges-first-wake-order.md`) lets new work start.
  (1) ~~**Weekly audit**~~ done 12-20 run 01:51 (due: last `reviews/2026-12-13-audit.md`, 7 days). `reviews/AUDITOR.md` weekly steps by a run that wrote none of the sampled items: blind re-review sample, coverage of PRs merged since 12-13 (#221–#228, #210, #212, #213), scorecard and report on `review-log`. No planted-error test (needs `KEY.md`; the loop never opens it). Value 6.
  (2) **Build batch** from BACKLOG P1/P4 under Bulk mode (up to 4 items, no shared files), e.g. B018 (Debate Hall spec "fifteen" → 16, no web needed), B029 small defects (zodiac `dispose()`, Oracle Bones wording). New Muse/atlas packages staged 12-14 (`bundle-2026-12-14-*`, `package-2026-12-14-*`, `fix-2026-12-14-pending-review-sitewide.md`, `fix-2026-12-10-room-audit-fixes.md`, `note-2026-12-14-*`): read and fold into BACKLOG before picking; anything nobody commissioned goes to Carter, not into a batch.
  (3) VR loop resumes its own building (VR-STATUS Next; Carter 12-19 "your call" → it builds again now that nothing mergeable waits).
0jt. (2026-12-14) done: #225, #226, #227 all live; VR stack live. B005, B006 done (BACKLOG).

Older open work (not repeated here): `handoff/replies/BACKLOG.md` (census, P0–P4). Older Next entries: the archive below.

## Parked / on hold (do not build)
- Protection charter D1–D3. Email list. Pythia Pantheon entry. VR beyond the pilot (the pilot runs in `VR-LOOP.md` since 2026-11-15), multilingual, Divine Casualties rebuild, ballgame,
  music (Council 7a). Room eggs (Council 3). Early China pilot. Background sound in videos: closed (Council 7b).
- **Gallery docent** (parked 2026-10-26, operating split 4). **Relic builds originate on the Muse side** (operating split 1):
  the loop only takes in finished armory rounds.
- Stream-engine CUT list (`decisions-2026-10-26-stream-engine.md`): never built.

## Needs Carter
**Open (2026-12-20 ~02:35 UTC):**
- **Merge #229 and #230** (phone touch sizes: sound button, Save as PDF, homepage pill and sideways scroll; Vault viewer buttons and timeline years). Reviewed, 0 findings; ask once Lighthouse is green. (a) yes, merge both (recommended); (b) hold.
- **New Muse/atlas files (BACKLOG B127–B130), one batch:** (1) Strip "pending review" labels site-wide? The note cites a Dec 7 ruling not found in `handoff/`, and CLAUDE.md says the tag stays until you clear each chapter. (a) yes, strip and update CLAUDE.md to match; (b) keep the tags (recommended until you confirm). (2) Cemetery flagship: (a) start Phase 1 next; (b) hold. (3) Shop links out to Gumroad/Printify (money rule): (a) build, with the corrected Sourcebook link; (b) hold. (4) Previous/next chapter doors, homepage podcast door: (a) build; (b) hold.
- ~~**Audit fix list (weekly audit 12-20):** (1) ch39 source log: mark old "2013"/"1856" lines superseded; (2) LICENSE: "no copying" covers original material only, 3D scans pointed to their credits; (3) VR plant culling: add the downward lean to the bound and its check; (4) LOOP.md Bulk mode onto main (docs only); (5) bump the English-panel cache number missed in #225. (a) yes as a list, merge by class (b) (recommended); (b) one by one.~~ **"a"**: `decisions-2026-12-20-carter-a-audit-fix-list.md` (folded into Next 0jx (0)). For when convenient (no decision): VR #214/#224 in the headset (VR-STATUS).

**Answered (struck, newest first; last 10, older in the archive)**
- ~~#224 / #228 merge yes; may the VR loop build while merges wait~~ "both" / "your call": `decisions-2026-12-19-carter-vr-224-228-yes-hold.md` (both live).
- ~~Merge what's finished~~ `decisions-2026-12-14-carter-merge-finished.md` (VR stack live 12-19).
- ~~#225 / #226 review needs page reads~~ "a": `decisions-2026-12-14-carter-a-review-225-226.md` (both live).
- ~~Two fixes saved as diffs (quotes, ch33)~~ "a": `decisions-2026-12-13-carter-a-push-quotes-ch33.md` (PR #225, #226).
- ~~Two museum quotes differ from the books~~ "a" (correct both to the books, build yes): `decisions-2026-12-13-carter-a-a-quotes-221.md` 1.
- ~~PR #221 CLAUDE.md pacing~~ "a" (per-item merge yes): same file 2.
- ~~#220 LICENSE~~ merged as is: `decisions-2026-12-13-carter-b-220-as-is.md`.
- ~~Permissions: #219 / LICENSE~~ "a": `decisions-2026-12-13-carter-a-finish-219-license.md`.
- ~~Scheduled runs can save notes but not code (#211, Alexandria start)~~ "a": `decisions-2026-12-13-carter-a-push-211-and-alexandria.md`.
- ~~Weekly audit 2026-12-13 (Newgrange size, LICENSE, audit fix list)~~ "a/a": `decisions-2026-12-13-carter-a-a-newgrange-license.md`, `decisions-2026-12-13-carter-a-audit-item-3.md`.

---
Older text: `handoff/archive/STATUS-to-2026-12-13.md` (moved word for word 2026-12-13 ~23:45 UTC, LOOP.md "Lean handoff files"); the 12-14 Next entries 0jr/0js are in this file's git history (all done).
