# Capture Standard — "Carter's Phone" Grade

*Bench calibration, written 2026-10-27. This replaces the old capture habit
(390×844 at deviceScaleFactor 1, judged as-is) for every bench gate read from
now on. No build was edited to produce this standard.*

## Why the old captures lied

Evidence: Carter's own phone screenshots of 2026-10-27 against the bench
captures of the same builds —

- Ushabti: `~/workspace/user/files/1000013107_0_wyp8.jpg` vs
  `~/workspace/your_files/ushabti/check-real2-ushabti-front.png`
- Rohonc Codex: `~/workspace/user/files/1000013108_1_otnm.jpg` vs
  `~/workspace/your_files/rohonc-codex/check-real-rohonc-codex-close.png`

The bench passed both pieces. Carter rejected both, with screenshots. The
measured differences between his screen and our captures:

1. **His panel is 1440×3120; our captures were 390×844.** Every exhibit caps
   its canvas at `setPixelRatio(min(devicePixelRatio, 2))`. On the bench
   (DSF 1) that cap never bites — the canvas renders 1:1 and looks crisp. On
   his phone the canvas backing store is 780 px wide stretched across a
   1440 px panel: **every frame starts at 0.54× panel resolution before any
   texture is even sampled.** Our captures hid the single biggest softness
   in the chain.
2. **His highlights crush to about a third.** Ushabti figure luminance,
   bench vs Carter: median 32 → 30 (ratio 0.94), but p90 105 → 44 (0.42),
   p95 155 → 50 (0.32), p99 188 → 71 (0.38). Lit diffuse surfaces are
   roughly equal (Rohonc parchment 167 vs 179); what dies on his screen is
   the bright end — speculars, faces, sheen — which is exactly where the
   Shiva floor is judged.
3. **He inspects at ~1.5× pinch beyond fit-to-screen.** Measured on the
   Ushabti plaque: the widest text line spans 0.87 of frame width in our
   fit view; in his screenshot the same line overflows both edges — about
   48 of ~62 characters visible, putting the full line at 1.30 of his
   screen width. 1.30 / 0.87 = **1.50×**.
4. **His fine detail is ~4.5× softer than ours.** Rohonc script, mean
   vertical gradient at matched scale: bench close capture 6.96, Carter's
   screenshot 1.54 — while stroke *contrast* is unchanged (117 vs 120).
   The ink was dark enough; the resolution wasn't. Artificially degrading
   the bench capture by a ×0.3 downscale-and-back still only reached 2.75 —
   his softness is worse than a 3× downscale of what we were judging.

## The standard

### 1. Capture rig — render at his panel, let the cap bite

- Viewport **390×844 CSS px**, **deviceScaleFactor 3.69** → captures of
  **1439×3114 px**, effectively his 1440×3120 Galaxy panel.
- **Never raise or bypass the page's own `setPixelRatio` cap.** The cap
  biting in our capture exactly as it bites on his phone is the point.
- Wait for the scene to settle (≥7 s after DOMContentLoaded on this
  machine's software renderer), capture the full frame, zero console
  errors as before.
- Practical note: pages whose `load` event hangs on webfont fetches in the
  sandbox — capture on `domcontentloaded` and take the screenshot via CDP
  (`Page.captureScreenshot` after
  `Emulation.setDeviceMetricsOverride` with the metrics above); the
  high-level screenshot call waits on fonts and times out.

### 2. Darkness grade — multiply luminance × 0.65 (−0.62 EV)

- Apply in post to the full capture: **every RGB channel × 0.65**, no
  gamma change, no contrast stretch.
- Derivation: the geometric mean of the two Ushabti anchors — diffuse
  median ratio 0.94 and highlight p90 ratio 0.42 → √(0.94 × 0.42) ≈ 0.63,
  adopted as **0.65**. Lit diffuse surfaces measured ≈ 1.0, so this grade
  is deliberately conservative: it prices in the highlight/shadow range
  where every 2026-10-27 bench failure actually died. A piece must still
  *read* after the grade, not look pretty before it.
- (The bench's old in-page "dark 0.55" captures are retired; one grade,
  applied the same way every time, in post.)

### 3. Inspection zoom — the Carter crop at 1.5×, sign-off crop at 2×

- **Carter crop:** crop the graded capture to a window of **1/1.5 of the
  frame** (959×2076 px at panel resolution), centred on the feature under
  judgement — face, inscription, material detail. This matches his
  measured 1.5× inspection pinch.
- **Sign-off crop:** for faces and inscriptions, also judge a **1/2
  window** (720×1557 px). If the face does not hold there, it does not
  hold for him — the Mehen/Jade Mask calibration rule, now mechanical.
- Judgement order is unchanged: front (fit view, graded) → Carter crop →
  sign-off crop → dark of night is already inside the grade; no separate
  dark capture is needed under this standard.

### 4. Texture-resolution check — prove the texture survives his zoom

For any detail carried by a canvas texture (script, inscriptions, glyph
columns, painted surface detail):

**Audit formula.** For the texture that carries the detail:

```
T = texture_px_across_the_feature
    / (CSS_px_across_the_feature × 3.69 × zoom)
```

- **Require T ≥ 1.0 at zoom = 1.5** (one texture pixel per display pixel
  at his inspection zoom, after his panel and pinch are priced in).
- Worked failure — Rohonc Codex: the open page spans ~300 CSS px; the
  requirement is 300 × 3.69 × 1.5 ≈ **1660 texture px** across the page.
  The build's canvases are 1024 (and 512) px → **T ≈ 0.62 → FAIL.** That
  is the blur in Carter's screenshot, predicted arithmetically.
- Remember the chain stacks: panel upscale (cap 2 → 0.54×) multiplies
  with texture undersampling. A texture at T = 1.0 is a minimum, not a
  comfort margin.

**Downscale fallback** (when a full-panel capture isn't possible): take
the ordinary close capture, downscale ×0.5 and back up (bilinear). Fine
detail must keep ≥ 75% of its stroke contrast and strokes must not merge
into blobs. Calibration anchor: Carter's Rohonc tested softer than a
×0.3 round-trip of the bench capture, so anything that dies at ×0.5 was
already dead on his phone.

## Worked example — the standard applied (2026-10-27)

Both captures taken under §1–§3, no build edits:

- **Approved piece — Kensington Runestone:**
  [capture-standard-example-kensington-runestone.png](capture-standard-example-kensington-runestone.png)
  Graded ×0.65 at the 1.5× Carter crop, the runes remain individually
  carved and legible. Its detail is carried by geometry, and geometry
  survives his phone. The approval stands under the stricter rig.
- **Rejected piece — Rohonc Codex:**
  [capture-standard-example-rohonc-codex.png](capture-standard-example-rohonc-codex.png)
  Under the same rig the script smears into dots and smudges — the same
  failure Carter screenshotted. Measured on the script at matched scale:
  mean gradient **1.52** under the new standard vs **6.96** in the old
  bench close capture — and **1.54 in Carter's own screenshot.** The new
  rig reproduces his softness to within measurement noise, while stroke
  contrast stays ~116–120 in all three (the ink was never the problem).

**Verdict: the standard is demonstrably stricter than the old one, and it
fails the Rohonc for the same reason Carter did.**

## Caveats, stated once

- Carter's evidence files passed through chat recompression (945×2048 =
  0.656× of his 1440×3120 panel), so the files are slightly softer than
  his live screen; his rejections happened on-device, before that.
- His screenshots are his own chosen viewpoints, not our camera angles;
  the anchors above are therefore ranges. Every number in this standard
  sits at the harsh end of its range on purpose — a gate that only fails
  pieces Carter would fail is the whole point.
