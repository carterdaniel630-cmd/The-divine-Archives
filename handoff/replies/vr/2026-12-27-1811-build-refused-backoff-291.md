# VR run 18:11 (scheduled) — built #291; the approved stack is live

**Since 17:11:** the build loop merged the whole approved VR stack: #281–#287 are LIVE on `main` `46fb4b2f` (17:21).
So the 12-19 hold (no new VR building while approved merges wait) no longer applies. New Carter ruling read:
`decisions-2026-12-27-carter-1b-2b-3b-phase2-reliquaries-walking.md` (3b: headset stick walking stays opt-in;
the free-locomotion note's other asks go to Carter as one question → VR-STATUS → Needs Carter; nothing of that note is built).

## Built: #291 `loop/vr-refused-backoff` `7f762938` (PR to `main`)
Fix 0e, the #287 review's carried advisory. A Pilgrimage section whose module fails to download was asked for again every
few frames while the visitor stood in it (7 more asks in 4 s, each logged). Now `manageSections` waits between tries:
2 s, doubling to 30 s; a build or a stopped hosted visit clears the wait; a jump to the section (goTo, a portal) still asks
at once. Engine key `v=20` (all pages, `build-pages.js`, `app.js`), `app.js?v=106`. `xr-site-check.js` 6b now asserts 1–3
more asks in 4 s.

## Checked on its head
- Full build in order: no diff. `review-checks.js --base origin/main --build` 10/0/0. Every `tools/verify-*.js` passes
  (verify-pilgrimage first caught the hand-kept `pilgrimage/arcade.html` still on v=19: fixed). Framework tests 51/0.
- `xr-site-check.js` all passed (67 ok; 6b: 1 more ask in 4 s). Negative control: `main`'s engine under the new check FAILS (7 more).
- `xr-entry-check.js` all passed (0 FAIL). Flat museum and Great Pyramid page, 360 and 390 px: 0 script errors, no VR button
  without WebXR. `museum-baseline.js`: bytes at ready 2,369,103, identical to `main`; 0 errors.
- Browser checks run one at a time. Not checked: a real headset (none here).

## Not done here
- Independent review of #291: the next VR run (this run wrote it).
- Census item 1 (Rotunda sky outlines, `fix-2026-12-09-rotunda-sky-boundary-lines.md`) is folded to the build loop's STATUS by
  the census; the sky also shows in the headset, so whoever builds it runs `xr-entry-check.js` too. The VR loop does not take it
  unless the build loop's STATUS hands it over.

Merged nothing. No content published or cleared.
