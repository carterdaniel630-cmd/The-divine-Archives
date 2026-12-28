# Codex Gigas V09: Pass 1 (build loop run 03:02, 2026-12-28)

Build: atlas's `handoff/relic-fill/codex-gigas/codex-gigas-v2.html` (on `staging/ready-line`), ported to
`docs/vault/codex-gigas-viewer.html`. Carter's (8) a: the loop does Pass 1 itself
(`handoff/decisions-2026-12-27-carter-a-a-relic-pass1-loop-301-merge.md`). New page: merge per item.
Stacked on PR #303 (`loop/relic-crown-of-thorns`), which adds the `study.rendition` link and the sitemap line this page needs.

**No web page could be opened this run.** Each read of the National Library of Sweden's pages and Wikipedia was refused
(an approval prompt nobody was present to answer). So this Pass 1 checks the plaque against the **V09 entry itself** only,
and removes every specific the entry does not carry. Nothing was added from memory. The removed details are listed below so a
run (or the reviewer) that can open kb.se can restore any that the library's pages support.

## 1. Named-detail audit against the real object (as V09 describes it)
| Detail | Model | V09 | Verdict |
|---|---|---|---|
| Size and shape | tall closed volume on a stand | about 92 × 50 × 22 cm | in proportion; no scale bar shown |
| Binding | dark aged leather over boards | "wooden boards covered with leather and metal fittings" | the colour is the modeller's; the plaque now says it is an artistic choice, not today's binding (atlas's note says the real binding is white leather; not checkable this run) |
| Fittings | corner and centre plates with bosses, griffins engraved on corner plates | "metal fittings" | kind matches; the plaque now says the fittings are modelled, not copied |
| Devil page | green-faced, horned, clawed figure in a white loincloth, facing a red-walled city | green-faced, horned, clawed, crouching, ermine loincloth; the Heavenly City on the facing page | matches in kind; a simple drawing, not a copy (the library's images are not reproduced, V09 rights line) |
| Text page | two columns, red initials and rubric bars, wavy strokes | Latin text | strokes only, no readable letters; the plaque now says the pages show layout, not the real text |

## 2. Plaque, line by line
Caption:
- "Early 13th century, Bohemia. 92 cm tall, the largest surviving medieval manuscript": V09. **Supported** ("About 92 cm").
- "the manuscript's maker is unknown": V09 names Hermann the Recluse as often taken to be the scribe, and lists it as open. **Fix 1:** "who wrote the book is not known for certain".

About:
- "about 1204–1230", Bohemia: V09. **Supported** (Podlažice added from V09).
- "310 calfskin leaves": V09 says vellum. **Fix 2:** "310 vellum leaves survive; some are missing."
- "The handwriting never changes … so it was almost certainly the work of a single scribe": V09 puts one scribe under "genuinely open". **Fix 3:** "remarkably uniform … many scholars conclude that one scribe wrote it over many years; that is widely held but debated."
- "Inside: the Latin Bible, histories, medical texts, charms and exorcisms": V09. **Supported**; named as V09 names them.
- "75 kilos, two people to lift it": V09. **Supported.**
- "Taken as war booty to Sweden in 1648": V09 "the Swedish army took it as plunder". **Supported**; 1697 fire added from V09.
- "shown to the public behind glass": not in V09. **Fix 4:** removed.
- Added: "The pages in this build show the layout … not the real text" (the model's text pages are strokes).

Binding:
- "white alum-tawed leather binding from 1819, by Stockholm bookbinder Samuel Sandman (78 riksdaler …, when a cow cost 45)"; "boards probably the originals"; "blind-stamped; the boldest stamp is a crown": none in V09, no source opened. **Fix 5:** removed; the card now says the dark leather is an artistic choice and the real book is bound in wooden boards covered with leather, with metal fittings (V09).
- "Bronze fittings … four corner pieces worked with griffins, a centre piece … raised boss … two chain staples": not in V09. **Fix 6:** the card says the fittings are modelled, not copied.

Devil:
- "Folio 290 recto": V09 "page 290 in the library's numbering". **Fix 7:** worded as V09.
- "about 50 cm tall": **not used.** V09 says the devil is "nearly a metre high"; atlas says about 50 cm. They disagree and no source could be opened. **Flag for Carter/reviewer:** the entry's "nearly a metre high" should be checked against kb.se (the page itself is about 92 cm). The plaque now says only "filling the whole page".
- "arms raised as if about to spring … red horns, red claws, a double red tongue, four fingers and four toes … ermine tails, the mark of a sovereign": beyond V09. **Fix 8:** reduced to V09's "crouching, green-faced, horned and clawed, in an ermine loincloth".
- "good against evil, facing each other": V09 gives the documented reading "sin and salvation on facing pages, with confession standing between them". **Fix 9:** worded as V09.

Legend:
- "a monk named Herman": V09's legend names no monk; Hermann appears in the calendar note. **Fix 10:** the legend as V09 tells it (broken vows, walled up alive, one night, prayed to the Devil), "folklore, attested only long after"; then the calendar's "Hermann the Recluse, often taken to be the scribe; that is not certain".
- "the maker's name is lost": see Fix 1.

## Removed details, for a run that can open kb.se
Sandman 1819 white alum-tawed binding and its cost; original boards; crown stamp; griffin corner pieces; chain staples; the devil's size (50 cm vs V09's "nearly a metre"); double tongue; four fingers and toes; ermine as a sovereign's mark; "calfskin"; "behind glass". Any that the library's pages support can go back on the plaque, with the source logged in `sources/v09-codex-gigas.md`.

## 3. The port
- `three.min.js` (old one-file three.js, not on the site) → `docs/assets/vendor/three/three.module.min.js` (r186) through an import map, as #303 and `museum.html` do.
- `outputEncoding`/`encoding` → `outputColorSpace`/`colorSpace`; `PCFSoftShadowMap` (removed in r186) → `PCFShadowMap`.
- Lights ×π for r186's physical units; the point light keeps the old linear falloff (decay 1). **No side-by-side with atlas's render was possible** (none in the repo; the old engine is not here): checked by eye in `handoff/previews/relic-codex-gigas/`.
- Added: back link, title, description, canonical, no-JavaScript line, fail message if the module never loads. Removed `maximum-scale=1, user-scalable=no` (blocks zoom).

## Verdict
Pass 1: **PASS after fixes 1–10**, checked against V09 only (no source page opened). Open notes for the reviewer and Carter: the devil-size disagreement in V09; a small light square on the left (City) page in the Devil view; the drawing of the Devil is simple; V09's sources are 1 of 3 Wikipedia.
