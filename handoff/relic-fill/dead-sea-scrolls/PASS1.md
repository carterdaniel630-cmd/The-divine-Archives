# Dead Sea Scrolls V02: Pass 1 (build loop run 03:57, 2026-12-28)

Build: atlas's `handoff/relic-fill/dead-sea-scrolls/dead-sea-scroll-jar-v2.html` (on `staging/ready-line`), ported to
`docs/vault/dead-sea-scrolls-viewer.html`. Carter's (8) a: the loop does Pass 1 itself
(`handoff/decisions-2026-12-27-carter-a-a-relic-pass1-loop-301-merge.md`). New page: merge per item. Built on `main`
`ab3f3ada`, which already has the `study.rendition` link and its sitemap line (from #303).

**No web page was opened this run.** The plaque is checked against the **V02 entry itself** only, and every specific the
entry does not carry is removed. Nothing was added from memory. The removed details are listed so a run that can open the
Israel Museum's or the IAA's pages can restore any that those pages support.

## 1. Named-detail audit against the real object (as V02 describes it)
| Detail | Model | V02 | Verdict |
|---|---|---|---|
| The jar | tall clay jar, ring base, bulging body, angled shoulder, short neck, wide mouth; ~62 cm in the code comments | "tall clay jars" in Cave 1; no shape or size given | kind matches; the page says shape, size, colour and wear are the modeller's and no particular jar is copied; no size shown |
| The lid | bowl-shaped lid resting ajar | not mentioned | the page says the lid is the modeller's |
| Contents | a rolled scroll leaning on the jar; a loose sheet on the ground | "leather scrolls wrapped in linen" inside the jars | staged beside the jar for the view; the page says so, and that the linen is not shown |
| The writing | two columns of strokes in the manner of Hebrew letters | the scrolls' texts (V02's contents sections) | **not real letters or words**; the page says no passage of any scroll is reproduced (as #304 did for the Codex Gigas text pages) |

## 2. Plaque, line by line (atlas's one-paragraph plaque)
- Title line "Qumran Cave 1 · c. 2nd century BCE": the jar's date is not in V02 (V02 dates the **scrolls**, c. 3rd century BCE – 1st century CE). **Fix 1:** no jar date; the sub-title says "A scroll jar of Qumran Cave 1 — a modelled rendition, not a replica".
- "Earthenware scroll jar with bowl lid, Qumran Cave 1": V02 "tall clay jars". **Fix 2:** "A clay jar of the kind found in Qumran Cave 1"; the lid moved to the model card as the modeller's.
- "Jars like this held parchment scrolls": V02 "leather scrolls wrapped in linen" (and most scrolls are "parchment (animal skin)"). **Supported**, worded as V02.
- "among the earliest known Hebrew Bible manuscripts": V02 "the oldest surviving manuscripts of the Hebrew Bible". **Supported**, worded as V02.
- "Found 1947": V02 "the winter of 1946–47". **Fix 3:** "In the winter of 1946–47".
- "the jar's form inspired the Shrine of the Book in Jerusalem": not in V02, no source opened. **Fix 4:** removed.
- "Armory plaque" tag: this is a Vault rendition. **Fix 5:** dropped.

Added, each from V02: the find (Ta'amireh shepherd, the stone, the broken pottery); the Great Isaiah Scroll (about 7.3 m, 54
columns on 17 sheets, the only book preserved complete); eleven caves, 900–1,000 manuscripts; materials, languages, dates;
"every book except Esther"; Enoch and Jubilees; the "who collected them" debate named as debated, not decided (V02's
"This entry does not decide the question"); the copyrighted images and where to see them.

## Removed details, for a run that can open a source
The jar's date ("c. 2nd century BCE"); "found 1947" (V02 has winter 1946–47); the Shrine of the Book's form as inspired by
the jar (or its lid); the jar's height (~62 cm, only in code comments, never shown). Any a published source supports can go
back on the page, with the source logged in `sources/v02-dead-sea-scrolls.md`.

## 3. The port
- `three.min.js` (not on the site) → `docs/assets/vendor/three/three.module.min.js` (r186) through an import map, as #303 and #304 do.
- The build already uses `outputColorSpace`/`colorSpace` and present-day light units (it was written for a newer three.js than
  the Codex Gigas build), so its lights are kept as written. `PCFSoftShadowMap` (removed in r186) → `PCFShadowMap`.
- Full-window canvas → the site's 4:3 stage; resize follows the stage. Reset button. Pauses when the tab is hidden; frees its
  GPU memory on leaving the page. The end-grain ticks used `Math.random` (a different finish on every load) → the build's own seeded random.
- Added: back link, title, description, canonical, no-JavaScript line, a fail message if the module never loads or WebGL is
  missing, info cards that work without the 3D view. Removed `maximum-scale=1, user-scalable=no` (blocks zoom).
- `THREE.Clock` (deprecated in r186, logged a console warning) → plain `performance.now()` timing; the page now logs no warnings.
- Headless phone check (390×844, Chromium with software rendering, one page at a time): veil clears in 4–7 s, no page errors,
  no console errors or warnings, no failed requests from the page, no sideways scroll, cards switch, the Vault entry links to it.
  Frame rate under software rendering: 1.8 fps, against 4.3 fps for the live Crown of Thorns viewer on the same setup; a
  1024 shadow map made no difference (1.8 both), so it stays at 2048 as built. Software rendering is not a phone GPU: the
  scene is a few meshes, but the reviewer should read the Lighthouse result and, if possible, a real phone.
- Seen by eye, for the reviewer: the jar reads vase-like (narrow neck, flaring mouth) and strongly ribbed, and the colour is a
  warm orange; all atlas's modelling, kept, and the page says the shape is the modeller's. A run that can open published
  photographs of the Cave 1 jars should compare the silhouette.
- **No side-by-side with atlas's render was possible** (none in the repo; the old engine is not here): checked by eye in
  `handoff/previews/relic-dead-sea-scrolls/`.

## Verdict
Pass 1: **PASS after fixes 1–5**, checked against V02 only (no source page opened). For the reviewer and Carter: the Dead Sea
Scrolls are scripture for living traditions, and the sheet carries Hebrew-like strokes that are not real text (stated on the
page): a sensitivity call, so NEEDS CARTER by rule, and a merge per item. V02's own source log is 2 of 15 Wikipedia (13%).

## Review F1 (run 11:54) — wording fix, run 12:20
The review found the model's silhouette (narrow neck, flaring mouth, strong ribs, warm orange) does not match how the
Cave 1 jars are usually described. No photograph could be opened unattended, so the shape is **not** changed. The page
no longer claims a likeness: "of the kind found in" and "in the manner of the tall clay jars" are gone; the title line,
summary, Vault link and model card now say the jar *stands in for* the Cave 1 jars, that its shape and colour are the
modeller's, and (model card) that they were not checked against photographs and should not be read as a picture of the
real jars. The code comment calling the profile "documented" now says it is the modeller's intended form. A reshape
against published photographs stays open for a session that can open them.
