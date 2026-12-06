# Plan: "Explore the web" — a network graph of the archive (awaiting Carter's approval)

Carter, 2026-12-06: "add dynamic network graphs" → he chose **plan first** (`handoff/decisions-2026-12-06-carter-graph-plan-search-a.md`).
Mock-up (real links, phone size): `handoff/previews/network-graph/mock-overview.png`, `mock-tapped-ch49.png`.
Nothing here is built until Carter says yes. New page = new feature: reviewed, merged per item.

## What the visitor gets
One new page, **Explore the web**: every chapter as a light, coloured by era (themes in gold), joined by the threads the
archive's own text draws between them. Tap a light: it moves to the centre, its connections form a ring with their names,
and a card offers "Open the chapter" and "Follow a thread". Switches add Gods & figures, Vault objects and Pilgrimage sites.
A plain list of the same links sits under the picture (for screen readers and anyone who prefers reading).

## The data is already there (counted on `main` `2783670b`)
- 84 chapters; **306 chapter-to-chapter links** (every "(chNN)" cross-reference in a chapter's body, sources excluded).
- From the entity registry (`framework/registry/`): 349 figure→chapter, 203 Vault object→chapter, 178 site→chapter/object,
  372 museum-room links. No new research is needed to draw them.

## Honesty rule for the page
A thread means **"the archive connects these two"**, never "one tradition borrowed from or influenced the other". The page says
so in one line under the title. Historical influence claims stay in the chapters, with their sources and contested flags.
Items held back on sensitivity grounds (D11) stay out, exactly as elsewhere on the site.

## How it is built
- `tools/build-web.js` writes `docs/assets/web-data.json` from `content/chapters.js` and the registry, with the layout
  **worked out at build time**, so phones do no heavy maths and the picture is the same on every visit.
- Drawn with plain SVG and a few lines of script: no outside library, no outside service, no AI. Motion only when you tap
  (and none if the phone asks for reduced motion).
- `tools/verify-web.js`: every link points at a real, published page; nothing held back appears; the data stays small.
- Checked like everything else: full build, review-checks, headless phone check, Lighthouse in the phone budget.

## Phases (each stops for Carter's yes)
1. **Chapters only**: the page, the tap-to-centre ring, the list view, a link from the Themes and Traditions pages.
2. **Switches**: Gods & figures, Vault objects, Pilgrimage sites.
3. **Follow a thread**: pick two chapters and see the shortest chain of links between them.

## Fits with the approved search work
The page's search box uses the deeper search Carter approved (other names and spellings, era and kind filters), so a
visitor can type "Ra" or "Djehuty" and land on the right light.
