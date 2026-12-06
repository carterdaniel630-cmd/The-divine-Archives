# VR loop run 2026-12-06 ~22:12–23:15 UTC: see-through animals fixed (PR #212)

Session ..01HFWzTootf7. VR-LOCK was 20:33Z (stale; the 16:12Z and 18:12Z runs left no branch, PR or reply, so this
run started the piece fresh). No HALT, no VR-HALT. Order: `order-2026-12-06-carter-vr-walk-evening.md` item 1.

## Built
**PR #212** `loop/vr-fauna-winding` **`73d4156f`** (on `main` `7c9d01c9`).
- Cause confirmed: `body()` in `docs/museum/fauna.js` wound every lathed torso/head/bill inward (fish torso 252/252
  triangles, cat torso 176/176, bills, insects: all inward; normals all inward). Land animals use a front-side material,
  so the near half was culled.
- Fix: one line, quad winding reversed; normals now outward. Cache: `fauna.js?v=9`, `app.js?v=67`.
- New `tools/verify-fauna-winding.js` (no browser; runs in verify.yml): fails on main, passes here; also checks the 12
  written-out profiles run front to back.

## Checked (on `73d4156f`)
- Full build order: no generated changes. Every `tools/verify-*.js`: pass. Framework tests 51/51.
  `review-checks.js --base origin/main --build`: 9 passed, 0 failed.
- `xr-entry-check.js`: all 12 sections pass (VR entry hidden without WebXR; flat museum unchanged).
- `museum-baseline.js` (phone 412 px, SwiftShader): 0 script errors.
- Zoo render (scratch page importing fauna.js's own walkers; cat, lizard, ibis, raven, owl, hare, crab, scorpion),
  live `main` vs this branch: draw calls 8 and 8; bodies solid after, hollow before.
  Shot: `vr/2026-12-06-animals-before-after.png`. Frogs and turtles did not spawn on the scratch ground (need lotus
  pads/water); their bodies use the same `body()` the check covers.
- **Not completed:** `ground-check.js` — headless Chromium crashes ("Target crashed") partway through, **on `main`
  as well** (same tool, same session), with and without SwiftShader flags. Environment limit, not this change.
  The reviewing run should re-run it.

## Not done / next
- Fish out of the water (order item 2): next VR run.
- Merge: VR, per item: independent review by a run that wrote none of it (not ..TootF7), GitHub green incl.
  Lighthouse, Carter's yes.
