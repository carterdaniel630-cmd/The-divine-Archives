# VR run 2026-12-26 18:10 (scheduled): independent review of #281 (a site's own page pauses its sound while hidden)

**Review batch, one PR** (VR-STATUS Next 00d: an unreviewed VR PR was waiting). This run wrote none of #281.
Merged nothing. Verdict: **would PASS, 0 findings** (auto-pass is suspended since the 2026-12-20 audit, so it is listed
under NEEDS CARTER as "would pass"). #281 now needs only Carter's per-item yes, after #265 → #268 → #272 → #273 → #275 → #277 → #278 merge.

Batch: VR, fix 0e: a Pilgrimage site's own page pauses its sound while the tab is hidden (PR #281)
Reviewed: 2026-12-26
Auto-pass: SUSPENDED (audit 2026-12-20: rolling accuracy 39/49 = 80%, below 90%)
Covers: loop/vr-site-hidden-sound@3db24733
Summary: 0 passed, 0 fixed, 1 needs you (would pass, 0 findings; Carter's per-item merge yes).

## What was reviewed
`5fa8fe29...3db24733` (the piece alone, over #278's head), 19 files, +32/−20:
- `docs/pilgrimage/engine.js` `bindInput`: the `visibilitychange` → `S.snd.pause(document.hidden)` listener moved out of the
  `HOST && S.snd` block, so it is added on the site's own page too. Added through `on()`, so a hosted visit removes it on leaving.
- Cache keys only: `engine.js?v=17` → `v=18` in `tools/build-pages.js` and the 15 site pages it writes; `museum.html` loads
  `app.js?v=104` (app.js imports the engine). No other line in those files changed (checked in the diff).
- `tools/xr-site-sound-check.js` part D: two new checks (hidden page pauses the site's own sound; shown again it runs).

## Read against the code it calls
- `sound.js` `pause(p)`: returns at once when no audio context exists yet (`!ctx`) or after `close()`, so a hidden page before
  the first tap makes nothing, and a closed hosted visit is untouched. Suspend/resume rejections are caught.
- The listener reads `S.snd` when it fires, so it is safe on a hosted visit opened without sound (`S.snd` null) and on the
  own page whatever the order `S.snd = createSound()` (line 690) and `bindInput` run in.
- Sound turned off with the button: `set(false)` sets the master to 0; resume on show runs the context silent. Same as a hosted
  visit already did.
- Shown again on a phone that refuses `resume()` without a gesture: the rejection is caught, and the next tap wakes it
  (`wake()` resumes a suspended context, engine line 630). Inferred from the code, not tested on a real phone.
- Hosted visits: before, the same listener was added whenever `S.snd` existed; now always, a no-op without sound. Listener
  count on leaving is unchanged (hosted-site-check below).

## Automatic checks (worktree on `3db24733`)
- Build order (stamp-dates, vault, chapters, pages, museum, framework, entity registry, sky): working tree clean after.
- `tools/verify-*.js`: 19 of 19 passed. `node --test framework/test/*.test.js`: 51 pass / 0 fail.
- `review-checks.js --base origin/main --build`: 9 passed, 0 failed, 0 warnings.
- GitHub on `3db24733`: 9 of 9 completed and green, Lighthouse included.

## Browser checks (one at a time, this run)
- `xr-site-sound-check`: **all passed** (A–D; part D's two new checks: hidden → `["suspended"]`, shown → `["running"]`; 0 script errors).
- **Negative control (this run's own):** the same check with `HEAD~`'s `engine.js` put back: **FAILS** at "a hidden page pauses its
  sound (["running"])", 1 FAILED; part C (hosted) still passes. File restored after.
- `hosted-site-check`: all passed (98 ok, 0 failed); "every listener the engine added is gone (34 before, 34 after)".
- `xr-site-check`: all passed (50 ok). `xr-entry-check`: all passed (230 ok; phone 360: no Enter VR button, flat mode draws).
- `museum-baseline`: 0 errors; 34 / 67 / 60 draw calls (budget 100).
- Not run: xr-site-read-check, xr-portal-check, fish-check (info points, portals, culling and the museum's scene untouched).
  Frontend-design skill: not installed in this session; no visual change.

## Checklist (REVIEWER.md §4)
1. Accuracy: no factual or sourced text changed. pass.
2–5. Lenses, tiers, contested claims, tone: no content change. pass.
6. Sensitivity: nothing shown or added. pass.
7. 3D: no visual change; sound pauses and resumes on the own page; 0 script errors in every check above. pass.

## Advisory (not a finding)
- The test stands in for a hidden tab by redefining `document.hidden` (as part C does). A real background tab, and whether a
  headset browser reports the page hidden while in an immersive session, are untested here; hosted visits have had the same
  listener since #268, so this adds no new headset case for the hosted path. Whoever next edits the sound check.

Refused steps: none. Pushed `staging/ready-line` and `review-log` only.
