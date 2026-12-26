# VR run 20:29 (scheduled): fix 0e, two more items → #283 (arcade keys), #284 (no lowering through stone)

No VR PR was waiting for review (#281 and #282 are reviewed), so this run is a build batch. Two pieces from VR-STATUS 0e.
They touch the same files (the engine key is in every Pilgrimage page), so they are stacked, not parallel:
`main` `345efc21` → #281 → #282 → **#283** → **#284**. Merged nothing.

## #283 `loop/vr-arcade-keys` `f1044026`: the hidden arcade loads the current engine and style keys
- **What it fixes.** The hidden Archive Arcade (`docs/pilgrimage/arcade.html`, hand-written, not built by `build-pages.js`) had
  kept `engine.js?v=12`, `museum.css?v=7`, `pilgrimage.css?v=1` while every built page moved on (`v=18`, `v=13`, `v=3`): a
  browser holding the old files kept them on that page (#282 review advisory). Nothing visible changes for a fresh visitor.
- **So it cannot drift again.** `tools/verify-pilgrimage.js` (run by verify.yml) now requires every page under
  `docs/pilgrimage/` and the museum's hosted visit (`docs/museum/app.js`) to use the keys `build-pages.js` writes.
  Negative control: on the old arcade it fails with 3 problems; on this head it passes.
- **Checks on `f1044026`:** full build order, no other output; 19/19 `tools/verify-*.js`; framework tests pass;
  `review-checks.js --base origin/main --build` passes. The arcade in headless Chromium at 360 and 390 px: builds its room,
  0 script errors, the three files load under the new keys (200). Picture: scratch only (the page looks as before).
  No museum file changed.
- GitHub at write-back: 8 of 9 green, Lighthouse still running (the review run confirms it).

## #284 `loop/vr-duck-walls` `c56878a8`: in the headset a low passage behind stone no longer lowers the view
- **What it fixes.** #272 review advisory (a): the lowered view's reach test took any lower passage within 0.7 m of the head,
  even through a wall, so a passage behind a thin wall could start a dip with no step taken into it.
- **Change.** `docs/pilgrimage/engine.js` `xrDuckWant`: a lower reach counts only when a line half a metre over the floor
  here to half a metre over its floor is clear of stone (keeps under a low ceiling and over a sloping floor); the line is drawn
  only for a reach that would lower the view, so most frames draw none (no new cost on advisory (c)). A counter `duckWalled`
  in `__PG.state().xr` for the checks. Keys: `engine.js?v=19` (build-pages, 14 built pages, the arcade, `app.js`),
  `app.js?v=105` (`museum.html`).
- **Finding while building (inferred, from a scan of the Great Pyramid's walking areas):** no same-floor case of a low passage
  behind a real wall turned up; the 11 candidates a region-only scan flagged were doorway corners, and the one tested in the
  harness (the recess beside the entrance's mouth) is open air. So on today's site the fix changes nothing a visitor sees;
  it guards the rule for any later room.
- **New check, `tools/xr-site-check.js` b3:** in the recess 0.7 m beside the mouth the view is lowered (the mouth is in reach
  in the open); a stand-in wall (a thin sheet added to the scene for the test only, among the walls the engine casts rays at)
  is put between them: the view stays at full height, the reaches behind it counted as walled; taken down, lowered again.
  b2's walk in and out of the open mouth counts no reach as walled. **Negative control** (the #283 engine): fails at both new
  checks (lowered 0.3 m through the wall).
- **Checks on `c56878a8`:** full build order (only the key lines changed); 19/19 verify; framework tests; `review-checks
  --build` pass. `xr-site-check` all passed. `xr-site-read-check` all passed (33 ok, 0 fail). The Great Pyramid page flat at 360 and 390 px:
  builds, 0 script errors, `engine.js?v=19` loads. `museum-baseline` (412×915, 4× throttle): 0 errors; 34 / 67 / 61 draw calls
  (budget 100); about 2.8 MB. `xr-entry-check`: all 230 passed (the VR button hidden where immersive VR is missing; 0 script errors).
- frontend-design skill: not installed in this session; neither piece is a visual pass.

## For the reviewer (whoever reviews #283 and #284 wrote none of them)
- #284's b3 wall is built from an existing wall mesh's constructors in the page (no three.js import in the harness); check it
  lands where meant (x = −0.58, the recess's floor, 3 m high, from the recess's back to 0.4 m past the mouth).
- `duckWalled` counts every walled reach on every call (39 over the ten frames of one placement): a count, not a number of walls.
