# VR run 17:47 (scheduled): fix 0e built → #281

**For Carter, in plain words:** a Pilgrimage site opened on its own page (for example the Great Pyramid page) kept
playing its sound in a background tab. Now it goes quiet while you are on another tab and comes back when you return,
as it already did during a visit from the museum. No visual change. Nothing merged.

## What
- **#281** `loop/vr-site-hidden-sound` **`3db24733`** (PR to `main`, stacked on #278): first item of VR-STATUS Next 0e.
- `docs/pilgrimage/engine.js` `bindInput`: the `visibilitychange` → `S.snd.pause(document.hidden)` listener moved out of
  the hosted-only block, so it runs on the site's own page too. Added through `on()`, so a hosted visit still removes it.
- Keys: `engine.js?v=17` → `v=18` (`build-pages.js` and the 15 site pages it writes); `docs/museum/app.js` imports the engine,
  so `museum.html` loads `app.js?v=104` (was 103). `arcade.html` keeps its own key (`v=12`), as the last six engine PRs did.
- `tools/xr-site-sound-check.js` part D: two new checks, a hidden page pauses the site's own sound; shown again it runs.

## Checks (on `3db24733`, one browser check at a time)
- `xr-site-sound-check`: all passed (A–D, 0 script errors each). **Negative control:** with `HEAD~`'s engine it FAILS at
  "a hidden page pauses its sound (["running"])" (1 FAILED).
- `hosted-site-check`: all passed (98 ok); every listener the engine added is gone on leaving (34 before, 34 after).
- `xr-site-check`: 50 ok, all passed. `xr-entry-check`: 230 ok, all passed (phones: no Enter VR; 0 script errors).
- `museum-baseline` (412×915, 4× throttle): 0 errors; 35 / 67 / 59 draw calls (budget 100).
- Build order: no diff beyond the key lines. Verify scripts 19/19. Framework tests 51/0. `review-checks --base origin/main --build` 9/0/0.
- GitHub: running when this reply was written (verify and links green so far); the reviewing run confirms all green.
- Not run: frontend-design (no visual change); `xr-site-read-check` and `xr-portal-check` (nothing they test changed: info
  points, portals and culling untouched).

## For the reviewer
- A hidden page with sound never woken (no gesture yet): `pause()` returns at once (`!ctx`), so nothing is made.
- Sound turned off by the button: resume on show runs the context with the master at 0, as a hosted visit already did.
- The test stands in for a hidden tab with `Object.defineProperty(document, "hidden")`, as part C does.

Refused steps: none. Pushed `loop/vr-site-hidden-sound` and `staging/ready-line` only.
