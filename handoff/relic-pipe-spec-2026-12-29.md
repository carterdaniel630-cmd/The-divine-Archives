# THE RELIC PIPE — BUILD SPEC

**Ruled by Carter, Dec 29, 2026** ("Fix it — build the automatic pipe"). **Written by atlas, Dec 29, 2026**, for Claude's loop to build on its Saturday wake (Jan 2, 2027, 3:00 PM ET), after the counting pickup. **First run: the Crown of Thorns, end to end.**

**Grounding papers:** the survival crawl (`survival-crawl-2026-12-29.md`, finding H-1) · the shared-shape fix map (`shared-shape-fix-map-2026-12-29.md`, §2.3–2.4, gaps G-1/G-2/G-3) · the master gap register (GG-52, GG-53, GG-54, GG-120; GG-34 downstream). Register fold-in of Dec 29: the pipe's stations stand as GG-131 (compression) and the GG-52/GG-120 amendments.

---

## 1. What is broken, in one paragraph

The pipe exists in two halves. The first half works: a built relic gets a Vault entry and a turnable viewer — proven live (Crown of Thorns viewer, PR #303, Dec 27; Codex Gigas viewer, #304). The second half was never built as a machine: placement of the relic *inside its museum room* is hand work through the loop, one handoff at a time. The measured state: relic-fill **Pass 1 stands at 0 of 132**; **49 built relics have no Vault home** (GG-53); **7 Vault entries have no build** (GG-54); and the pipe's own inspection station cannot execute at all — no headless renderer exists in this environment, so Pass 1 batch 1 was held Dec 22 and re-held Dec 24 at the same gates (GG-120). This spec builds the whole pipe as one machine, with the missing stations named inside it.

## 2. The Crown's verified state (the first run's starting point)

Checked live Dec 29, 2026 — CLAIM = EVIDENCE:

- Vault entry **V06 is live**: getconexto.com/vault/crown-of-thorns.html
- The **turnable viewer is live**: getconexto.com/vault/crown-of-thorns-viewer.html — linked from the entry's "Study the object" section; live since Dec 27 (#303); re-verified live Dec 29.
- The museum directory lists the Crown in **Wing VII · Scholasticism** (with the Codex Gigas and the Voynich Manuscript), and the ch28 chapter page shows its rendition.
- **Placement inside the walkable room is NOT verified.** Nobody has walked the room and found the Crown in place. That unverified step is exactly what this pipe exists to close.
- One honesty note the build must carry: the dual-mode museum shell (GG-34) is unbuilt — the museum walks flat today. The pipe therefore places relics **as data** (see Station 5), so the same placement record feeds the flat museum now and the walkable shell when GG-34 lands. The pipe does not wait on the shell; the shell inherits the pipe's placements.

## 3. The pipe, station by station

A relic enters at Station 1 and exits at Station 7 with a landed record. No station is a hand edit.

**Station 0 — THE SITE CENSUS (fix-map gap G-1).** Before or inside the first run, take the deployed site's true measure from the production repo: total file count, total bytes, and the museum/model share of both. Record the three numbers in STATUS with the date. This census is the measurement the host-shape decision (register GG-130) waits on; the counting pickup (road step 1) is its natural sibling — take them in the same wake if the counting work reaches the repo first, and say in STATUS which job took it so it is never taken twice or never. Every later pipe run re-checks the census delta its own placement caused (files added, bytes added).

**Station 1 — INTAKE AND ROOM ASSIGNMENT.** The relic of record comes from the relic register (the governing record for the 132). Its room assignment comes from the museum directory's wing structure — the same assignment a visitor sees in the directory (Crown → Wing VII · Scholasticism). The pipe reads both; it does not invent either. A relic with no register entry or no wing assignment stops the pipe for that relic and is reported by name — never guessed into a room.

**Station 2 — THE BUILD, AT THE FLOOR.** The relic's 3D build must stand at the relic floor (the Ring of Solomon is the floor of record: true 3D, no cutouts, honest materials). Builds are upstream of this pipe for the 7 unbuilt entries (GG-54) — the pipe takes built relics; it does not lower the floor to fill a room. For the Crown, the build exists.

**Station 3 — THE COMPRESSION STATION (fix-map gap G-2; register GG-131).** Every model passes through compression before placement, per the fix map's verdict (§2.4): **Draco for geometry + a texture pass (resize + WebP/KTX2)**. Planning range from the fix map's measured evidence: **−70% to −86% of delivered weight**. The **light tier is the web tier**; rich variants stay off the web path. The station records, per model: weight before, weight after, and the ratio. A model that cannot be compressed without visible loss is reported by name with both weights — it is not silently shipped heavy and not silently degraded.

**Station 4 — STORAGE AND STREAMING (fix-map gap G-3; register GG-132).** In the shared shape, models live in **R2-style streamed storage** (a bucket on Carter's existing Cloudflare account, served over a custom domain — the `r2.dev` public URL is a test surface, not the production pattern), streamed into the page when a visitor enters the room or opens the viewer; R2 objects count against neither the Pages file budget nor the per-file cap. **The pipe is built storage-agnostic:** a model is data plus a URL, and the pipe neither knows nor cares which host the URL points at. Standing the bucket up is Carter's hands (account work is his; register GG-132) and **does not block the first run** — the Crown's first run points the pipe at the model's existing Pages-hosted URL, and when the bucket stands up, placements re-point by data change, no rebuild. Per-room / per-model loading is a pipe rule, kept from the site's working pattern: no visitor ever downloads a whole museum.

**Station 5 — AUTOMATIC PLACEMENT (the ruled fix itself).** The pipe writes the relic into its assigned room's data: the room's relic set gains the relic, its placed position, and its viewer link — as the pipe's output, never as a hand edit to a room page. One placement, one record (Station 7). Because placement is data, it serves the flat museum today and the dual-mode shell (GG-34) when it lands, unchanged.

**Station 6 — THE INSPECTION STATION (register GG-120).** The station that cannot execute today. What it needs, specced so the loop can build it:

- A **headless Chromium** (Playwright, Puppeteer, or equivalent) runnable in the build environment, with WebGL/Three.js execution — a renderer that loads the real room page, not a static fetch.
- Captures at **phone size and desktop size**: the room as a visitor meets it, and a capture **from the relic's placed position viewpoint** (the walk view — the relic found in place, in frame, in the room's company).
- **Console-error capture on every load**: a placement that renders with errors is a failed placement, reported with the errors, not a passed one.
- Captures are **evidence read by eye** against the placement record (the Astra discipline: the render is the evidence, never the code or the claim).
- If the loop's own environment also cannot run a headless renderer, the loop **says so plainly in STATUS** and the station stands blocked by name — the fallback until then is atlas's live-fetch walk plus Carter's phone walk, and no placement is claimed verified on code alone. What the station may never do is pass silently.

**Station 7 — VERIFICATION BY WALKING, AND THE LANDED RECORD.** A placement is verified only by walking: enter the room at its live URL as a visitor, find the relic in place, follow its link, open the viewer, confirm the model loads and turns. Then write the relic's **landed record** (the joined-record discipline of GG-124): relic · room · model weights before/after compression · entry URL · viewer URL · model URL · inspection captures' names · walk evidence (what was walked, when) · date. **Claim = evidence:** nothing in STATUS or any report calls a relic placed on the strength of a merge. Placed means walked.

## 4. The first run — the Crown of Thorns, acceptance list

The first run is done when every line below is true and evidenced:

1. The Station 0 census numbers are in STATUS (or STATUS names the counting job as their owner, with the date they land).
2. The Crown's model has passed the compression station; both weights and the ratio are recorded.
3. The Crown's viewer page loads the compressed model and the model turns.
4. The pipe — not a hand edit — has placed the Crown into Wing VII · Scholasticism's room data.
5. The inspection station has produced the room's capture set, before and after placement, with console state reported. (If the renderer cannot be stood up, this line is met by the named fallback in Station 6, and the block is recorded — not skipped.)
6. The live walk is verified: room → Crown in place → viewer opens from the room → model turns.
7. The Crown's landed record is written (Station 7 fields complete).

## 5. After the first run — the pipe at work

- **Pass 1 (GG-52)** runs through the pipe batch by batch, evidence-ready first, in register order — the pipe is how the 0 of 132 moves.
- **The 49 homeless builds (GG-53)** enter at Station 1 in register queue order; the Treaty of Kadesh keeps its gate line intact (staging build only — no merge or live without Carter's yes at merge time).
- **The 7 unbuilt entries (GG-54)** enter at Station 2 as their builds reach the floor.
- Every run reports: relics placed, relics stopped and why (by name), census delta, and the running Pass 1 count — the one governing count, stated the same way every time.

## 6. Standing rules that ride this build

- **Merges stay Carter's, per item.** The pipe's output rides the loop's normal review; nothing here is a merge yes.
- **Claim = evidence.** Placement, compression ratios, and census numbers are claimed only from the run that measured them.
- **The floor does not move.** A relic that fails Station 2 or Station 3 is reported by name; the pipe never degrades a build to make a room look filled.
- **No spend.** The R2 free tier is the planning ground (fix map §2.4); anything past a free tier is a Spend-Rule question for Carter, named before it is touched, never assumed.

*— Spec filed Dec 29, 2026. The staging note carrying this spec's summary rides the loop's handoff lane the same day; the counting pickup still goes first on the wake.*
