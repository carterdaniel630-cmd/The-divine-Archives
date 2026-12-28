# Delta review of PR #304, Codex Gigas V09 rendition (build loop run 03:33, 2026-12-28)

Batch: Codex Gigas V09 turnable rendition, review fix delta (PR #304)
Reviewed: 2026-12-28
Auto-pass: SUSPENDED (audit 2026-12-20: rolling accuracy 80%, below 90%)
Covers: loop/relic-codex-gigas@e8e26aba (delta 958929e9..e8e26aba)
Summary: 1 passed, 0 fixed, 0 need you (the pre-existing V09 note from run 03:20 stays with Carter).

This run wrote none of #304: the build is run 03:02's, the fix commit e8e26aba is run 03:20's. Diff reviewed:
958929e9..e8e26aba, one file, `docs/vault/codex-gigas-viewer.html`, +10 / -1: a 32x32 canvas with a white radial
gradient becomes a CanvasTexture (registered with `track()`, so it is disposed with the other resources on page exit) and is
set as `map` on the dust PointsMaterial. Colour, size, opacity and blending are unchanged. No text, claim, source or data
changed; nothing religiously sensitive (V09 is not on the sacred-object list); no new page beyond what #304 already is.

Automatic checks on e8e26aba (base origin/main ab3f3ada): review-checks --base origin/main --build 10 passed, 0 failed,
1 warning (V09 source log Wikipedia share 50%, a note carried from run 03:20); the build left no drift; 19/19
`tools/verify-*.js`; framework tests 51 pass / 0 fail.

Headless (iPhone 13, Chromium, swiftshader): the real page loads with no page errors, no console errors and no failed
requests, 390 px wide; "The Devil's page" view shows no square artefact. In a throwaway copy with the mote size raised from
0.07 to 0.9, every mote draws as a round, soft dot, so the real cause (untextured points render square) is fixed, not hidden.

GitHub on e8e26aba at 03:35 UTC: guard, originality, checks, runtime x2, test, links completed success; lighthouse in
progress. The merge still needs it green, then Carter's per-item yes (new page).

PASSED (1)
  - site:pr304 delta | loop/relic-codex-gigas@e8e26aba | round soft dust motes; checklist 7 (3D) pass, items 1-6 not
    touched by the delta | 0 findings

Frontend-design skill: not installed in this session.
