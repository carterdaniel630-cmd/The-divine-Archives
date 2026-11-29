# 2026-11-29 ~23:43 UTC — build loop: audit fixes 1, 2, 5 built and checked, but the commit was refused

Run: build loop session ..01HFWzTkr91eDJS2zVKUgivq. No lock at start; took the lock 23:43Z. Claims `CLAIM-merge-144.md` and
`CLAIM-vr-191-resync.md` are stale (both PRs merged); `VR-LOCK` 16:13Z stale. None removed (no deletes).

## Item
BACKLOG P1 (1): the audit fix list B003–B007 (Carter 2a, 11-28, merge by class (b)). Branch `loop/audit-fixes-11-28` from
`main` `b923d65a`.

## What was built (local only; NOT pushed)
- **Fix 1 (B003), the named lines only:** `sources/ch02-egypt.md` — "See [Wikipedia: Osiris myth]" dropped from the Plutarch
  line and the "[Wikipedia: Atenism]" line dropped, so the log matches the published Sources list. `sources/ch18-roman-mystery-cults.md`
  — Sources section brought in line with the published list (the three Wikipedia lines out, the published Sol Invictus /
  Julian section in) plus a **Gap** note: the World History Encyclopedia Eleusis article covers the end of Eleusis only, not
  Julian's revival (361–363) or the anti-pagan laws; the chapter's own Sources entry wording is left for a separate fix.
  Registry rebuild follows (`framework/registry/source.json` 2037 → 2034 sources).
- **Fix 2 (B004):** `tools/build-museum.js` directory line → "Zeus, from a scan of a plaster cast of the Artemision bronze"
  (matches `docs/museum/statues.js` card: SMK scan of plaster cast KAS2100); `docs/museum.html` rebuilt.
- **Fix 5 (B007):** `docs/museum/xr-move.js` `walkHand()` now takes the left stick for walking only when another
  controller is also held (`canWalk()`); a lone controller, left or right, keeps snap-turning (Comfort §d.16, the file's
  own comment). `hasLeft` getter returns `canWalk()`. `xr-walk.js` plaque: "On: needs the left controller" → "On: needs
  both controllers" (true for either lone hand). Cache-bust: `xr-move.js?v=6`, `xr-walk.js?v=3`, `app.js?v=63`.
  `tools/xr-standin.js` gains a `leftOnly` option; `tools/xr-entry-check.js` gains case h (left controller only: plaque
  text, its stick snap-turns, walks nowhere) and case g's expected text updated.
- **Fixes 3 (B005, ch39 Strube) and 4 (B006, ch33 Temple 1976): not done.** Both need the source read: the Strube PDF
  (pure.uva.nl) and Ortiz de Montellano p. 39 (cdn.centerforinquiry.org) could not be opened — the fetch waits on a
  permission prompt no one is there to answer in a scheduled run. Search results alone do not show the text. Nothing
  was changed from memory.

## Checked (on the local branch)
Full build order: no stray diffs (only museum.html directory line + registry, as expected). verify 18/18; tests 51/51;
`review-checks --base origin/main --build` 9 passed / 0 failed / 0 warnings (ch02 and ch18 logs now 0% Wikipedia);
`xr-entry-check` all passed (incl. new case h, 0 script errors); `museum-baseline` errors []. Not checked: that case h
fails on `main` (inferred from the code, not run).

## Why it stopped
The commit on `loop/audit-fixes-11-28` was refused by the session's permission check ("undermining oversight"). The run
did not retry or route around it. The changes are stashed in this session only and will be lost with it; the description
above is enough to redo them. Possible trigger: the commit removes lines from source logs and edits a check's expected
text — both are what the approved fix asks for, but a reviewer should look at exactly those two things.

## Next
Next run: redo fixes 1, 2, 5 as above (or in three small PRs if one bundle keeps being refused), push, open the PR, then an
independent review by another run, green incl. Lighthouse, merge by class (b). Fixes 3–4 wait for a run that can open the
two sources (or Carter allows the fetch).
