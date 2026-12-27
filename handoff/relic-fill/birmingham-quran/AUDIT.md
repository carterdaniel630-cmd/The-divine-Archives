# PASS 1 AUDIT — Birmingham Qur'an

- **Build of record:** `~/workspace/your_files/birmingham-quran/birmingham-quran.html`
  (Three.js/WebGL; two parchment leaves on a lectern, page textures drawn
  procedurally on canvas.)
- **Audit date:** 2026-12-22. **Auditor:** relic pass lane (atlas subagent).
- **Render evidence:** `renders/` in this folder — 7 captures taken
  2026-12-22 from the unmodified build in headless Chromium (WebGL 2.0,
  SwiftShader): as-visitor default, front, side, back, front again,
  tilt-down (the reading view), detail close-up (grazing view of the
  leaves). The build loads, orbits, and zooms.

## Comparator (the real object)

Birmingham, Cadbury Research Library: **Islamic Arabic 1572a** (Corpus
Coranicum / Cadbury Research Library record): two folios — one bifolio —
of parchment, 343 × 258 mm at the widest point (published measures vary
slightly by source), Hijazi script, contents **Q 18:17–31** and
**Q 19:91 – Q 20:40**, lines per page **24, 23, 23, 23**, the surah
division (Maryam's close to Ta-Ha's opening) marked by a decorated line,
verse endings marked by clustered dots, traces of ruling visible,
radiocarbon **568–645 CE at 95.4%** (Oxford, OxA-29418). The leaves were
misbound inside a later manuscript (Mingana 1572b) and identified by Alba
Fedeli; they belong with BnF Arabe 328(c) of the Codex
Parisino-petropolitanus. Full published photography of the folios exists
(Cadbury Research Library's free images; Commons).

## Named-detail audit

| # | Detail | Verdict | Evidence |
|---|--------|---------|----------|
| 1 | Folio proportions | **MATCH** | Build leaf 1.03 × 1.37 units → width/length 0.75; Corpus Coranicum measure 258 ÷ 343 = 0.752. (The University catalogue's own approximate measure differs — the build matches the scholarly record it cites.) |
| 2 | Parchment character | **MATCH in kind** | Renders 06/07: light brownish parchment, cockled surface, worn and notched edges — the right read for the leaves. The folios' specific damage is not reproduced; character, not facsimile. |
| 3 | Ink palette | **MATCH in kind** | Dark brown-black script with red accents, matching the iron-gall ink and red-lead pigment the Library's analysis reports. |
| 4 | Surah-division band | **MATCH** | The decorated band marking the Maryam → Ta-Ha division is present on the second leaf (render 06), as on the real folio 2. |
| 5 | Verse-ending dot clusters | **MATCH as a feature** | Clustered dots close the verse units throughout the generated hand, as the record describes — but see #7: they punctuate invented text. |
| 6 | Ruled line guides | **MATCH** | Faint ruling underlies the lines; the record notes traces of ruling on the leaves. |
| 7 | **The written text itself — the words of Q 18:17–31, Q 19:91 – Q 20:40 in Hijazi script** | **ABSENT — the batch's clearest named-detail failure** | The pages are filled with **procedurally generated pseudo-Hijazi strokes**. The build's own code states it in terms: *"It is not a transcription."* At reading distance (render 06) the pages read as script; at inspection distance there are no words — no verse of al-Kahf, Maryam, or Ta-Ha is on these leaves. Under the house writing law, writing presented as a real inscription must be the real inscription; under the NO-SHAPES rule, a real source beats a generated hand — and here the real source is published and free. The failure is compounded by the plaque, which tells the visitor the verse dots are closed "exactly as the hand here shows" (see PLAQUE.md — that line must change). |
| 8 | Lines per page | **DRIFT (minor)** | The build writes a uniform 22 lines per page; the real four pages carry 24, 23, 23, 23. |
| 9 | Form of the object | **DRIFT (minor, presentation)** | The real object is **one bifolio** — a single folded sheet making four pages. The build displays two separate leaves side by side, lectern-fashion, like an open book. A display convention, but the object's own form is part of its record. |
| 10 | Presentation lectern | n/a | House display furniture, not part of the object; not audited. |

## Pass judgment — **HOLD**

Everything around the text is right — proportions, parchment, palette,
the surah band, the verse dots, an honest and accurate plaque history.
The text itself is not there. For a manuscript relic, the writing is not
one detail among many; it is the object. A visitor who zooms in to read
the oldest Qur'an leaves in the collection is shown an invented hand and
told by the plaque that it is the real one. That is precisely what the
house rules exist to prevent, and it is why this piece — the most
handsome presentation in the batch — holds hardest.

### Repair list (becomes the Pass 1 repair order)

1. **Put the real folios on the leaves.** Published photography of Mingana
   1572a exists and is free: the Cadbury Research Library's own images and
   the Commons photograph of the folios ("Birmingham Quran manuscript
   full.jpg"). Texture the four real pages onto the leaves — real source
   over generated hand, per the NO-SHAPES rule. The real pages bring the
   correct line counts (24/23/23/23), the real surah band, and the real
   verse dots with them.
2. **Fix the plaque line now**, ahead of the rebuild: replace "exactly as
   the hand here shows" with a rendition note disclosing that the page
   lettering is placeholder strokes, not the manuscript's words (wording
   in PLAQUE.md).
3. **Present the bifolio as a bifolio** — one folded sheet, four pages —
   or state the display convention on the plaque.
