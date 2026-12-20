# THE BACKLOG — full census and priority ledger

**As of:** 2026-11-29 ~23:30 UTC. Live site `main` = `b923d65a` (#191 merged 21:49 UTC). **No open pull requests** (GitHub, checked this run).
**Ordered by:** `handoff/order-2026-11-22-backlog-census.md` (atlas for Carter, 2026-11-22); scope widened by Carter 2026-11-28
("census first. include every note, project system and loop handed over by meta muse", `decisions-2026-11-28-carter-census-first-1a-2a-3a.md`).
**Built from:** the nine raw sweeps in `handoff/replies/backlog-census/` (parts 01–05, 07–10; part 05 covers slices 5 and 6, so there is no part 06),
pushed by the 17:44Z run (`8281cebf`), merged and de-duplicated by the 22:44Z run. KEY.md was never opened by any sweep or by this merge.
Raw parts stay as the evidence behind each row; a row's "Sources" names the notes, and the part file names the commit evidence.

## How to read it

- **One row per item.** Where several notes asked for the same thing, they are merged into one row that names all of them.
- **State:** done · built-awaiting-gates · in progress · held-by-gate · needs-Carter · orphaned (nobody was doing it; the row names an owner now) · parked · unclear.
- **Owner:** **loop** (build loop), **VR loop**, **atlas** (Muse side, chat sessions), **Carter**.
- **Bands** (Carter's order, in this order): **P0** the save fix · **P1** Carter's yes already given · **P2** honesty and source fixes ·
  **P3** site and museum build-out · **P4** commissioned builds, in commission order · **P5** everything else, oldest first ·
  **LAST** the Flood · **MP** museum multiplayer (held until atlas stages its design).
- **P1 vs P4, the line drawn here:** P1 holds fixes, corrections and small changes Carter has already said yes to. New things he
  commissioned (rooms, exhibits, pages, games, features) sit in P4 even when the yes to build exists; the Gate column says whether the
  merge still needs his per-item yes (it always does for new builds: scheduled-task limits and LOOP.md "Merging").
- **Disagreements are flagged in the row** (⚠) and gathered in "Where the records disagree" below.
- **Carter's verdicts are gathered once**, at the foot ("Carter's desk"). Rows that wait on him say `needs-Carter → D<n>`.

## The count

| What was swept | Count |
|---|---|
| `handoff/` files (slices 1–8) | **487**: 83 record-only, 268 discharged, 125 open, 9 parked, 2 unclear (part totals: 30+127+135+57+20+37+81) |
| Loop standing records (STATUS, MERGEABLE, CURRENT, VR-STATUS, 219 dated replies) | 240 records read (part 10) |
| Raw item rows in the parts | 396 (40+46+25+36+20+32+23+114+60), of which 95 source-flag rows, 19 VR rows and 12 "done/already answered" rows |
| **Ledger work rows after merging duplicates** | see "Ledger totals" at the end (counted by script from this file) |
| **Source-flag register** (claims left with no source by the Wikipedia strip) | **177 open flags on 93 pages** (151 on the 1–167 register + 26 from strip parts 1–2 that were never numbered into it); 16 closed on main |

The old "151 of 167" figure was right as a number but missed 26 flags (part 09, "Source-flag method"). Kind B (209 "could not open /
search only" lines in 146 source logs) and kind C (113 of 193 logs over 20% Wikipedia) are counted as one row each, not in the 177.

---

## P0 — the save fix

| ID | What | Sources | State | Gate / owner | Notes |
|---|---|---|---|---|---|
| B001 | Runs are stopped part-way by the session's permission check: lock commits, merge-only re-syncs, review-log filing and chain calls refused at random, so runs end without writing back | part 10 row 1; replies 2026-11-28-run-2056, 2026-11-29-run-1543, -2143; this run (lock commit + push in one command refused 22:43Z, the same steps run separately went through) | unclear | Carter (app permission settings) / atlas; loop records each refusal | The 11-22 save-rules yes (#186) is live and the default branch is now `main`; refusals continue. Carter allowed chaining live on 11-29 ("b"). |
| B002 | The scheduled reviewer and auditor routines cannot save (no repository attached), so the monthly planted-error test has not run since October; auto-pass stays OFF until a fresh test batch is scored | CARTER-TO-TRY 2026-10-11; CURRENT "Needs Carter"; resumption-pack 11-21 Item C; decisions-11-14 rok-citations Q2; decisions-11-28 1a; STATUS Needs Carter (weekly audit 11-14 (2)) | needs-Carter → D1 | Carter (routine settings). The loop can never do it: scoring means opening KEY.md | ⚠ band: part 01 P0, parts 04/10 P2, part 02 P5. Put in P0 because it is a save failure. |

## P1 — Carter's yes already given

| ID | What | Sources | State | Gate / owner | Notes |
|---|---|---|---|---|---|
| B003 | Audit fix 1: Wikipedia lines still in `sources/` logs (e.g. ch02 log l.15, l.22; ch18 Julian entry) | weekly audit 11-28 "Still open" 1; decisions-11-28 2a | **done on main** (`4d122b0d`, found 2026-12-20 by run 06:48) | loop; independent review 0 findings, green incl. Lighthouse, merge by class (b) | Ties to kind C (B046). Scope: the named lines, not a full log rewrite. |
| B004 | Audit fix 2: "Zeus, from a scan of the Artemision bronze" → scan of a cast | same, 2 | **done on main** (found 2026-12-13 by the 21:41 run: `tools/build-museum.js` l.211 reads "from a scan of a plaster cast of the Artemision bronze") | loop; by class (b) | Still on main: `tools/build-museum.js` l.211 |
| B005 | Audit fix 3: ch39 Strube entry credits him with more than he says | same, 3 | **done on main** (#227 `d7910c1b`, 2026-12-20, by class (b)) | loop; by class (b), per item if the review sends it to Carter | From the #167 audit disagreement |
| B006 | Audit fix 4: ch33 source log l.29, Temple's date (1976; Skeptical Inquirer 1996 p.39) | same, 4 | **done on main** (#226, in `c8d2a36f`, 2026-12-20, by class (b)) | loop; by class (b) | From #180 |
| B007 | Audit fix 5: `walkHand()` reads the left hand only, so a right-hand-only visitor loses snap turn | same, 5 | orphaned | loop or VR loop; by class (b) | `docs/museum/xr-move.js` ~l.162 |
| B008 | VR: walking into the golden Pilgrimage arch leaves VR and opens the site page flat | field report 11-16 addendum; vr-fix-order 11-22 #6; decisions-11-28 1(a); VR-STATUS Next 3 | orphaned | VR loop (`loop/vr-arch-exit`); merge per item | Build yes given; not started on main |
| B009 | VR: floors and ground in the other pilot rooms made to match Egypt (ground below the glass, deck floating, floor height; "ground reacts in only one or two rooms") | 11-15 note; field report 11-16 #2–3; vr-fix-order 11-22 #4 + "what works"; decisions-11-28 2; VR-STATUS Next 5 | orphaned | VR loop: measure, before/after flat + headset; merge per item | #169 raised ground is live; Carter overturned "done" on his 11-22 walk. Nothing in Egypt changes. |
| B010 | VR: "RUN THE SKY" plaque under the Rotunda dome | vr-fix-order 11-22 #5; decisions-11-28 3(a); VR-STATUS Next 6 | orphaned | VR loop; merge per item | Control only, no new sky content; draw calls tight (Egypt 158/160) |
| B011 | VR: archways do not move you (Rotunda ↔ Wing II, atrium ↔ ch02/ch03) | field report 11-16 #6; vr-fix-order 11-22 #1; VR-STATUS Next 2 | orphaned | VR loop (`loop/vr-portals`); merge per item | #187 only culled portals. ⚠ band: parts 03/05/09 P3, part 10 P1 (Carter's own walk order). P1 here. Gates Arcade/Pilgrimage travel in VR. |
| B012 | VR: Wing II hallway walls glitch going in/out of corridors | field report 11-16 #1; vr-fix-order 11-22 #3; VR-STATUS Next 4 | orphaned | VR loop: reproduce first; merge per item | #190 draw ledger only measured it. Same ⚠ band note as B011. |
| B013 | **PR #194 (2026-11-29), Carter yes 3a; review pending.** Games placement step C: Arcade cabinet plinths to one plain stone; confirm Archive Chess's Egypt link is gone | decisions-2026-11-22-games-call-4-plinths (call 3 inside); resumption-pack 11-21 Item A; reply 2026-11-22-run-0245 "Not done" | orphaned | loop; merge per item | ⚠ STATUS Next says "rest of games Item A waits on Carter", but all four calls are answered: buildable now. `hall.js` floorAtlas still per-cabinet on main. |
| B014 | Library Rescue and Alchemist's Magnum Opus go in the Arcade only, when each goes live | decisions-2026-11-21-games-placement; resumption-pack Item A | held-by-gate | waits on each game going live (B097) | Neither is on main |
| B015 | The Unfinished Journal part 2: plumb-line instead of whip, sand torrent/scree instead of boulder, bigger hero (camera zoom), spike pit 7 → 5, check every jump; rebuild with Carter's own face (replaces closed #60) | note-2026-11-07-journal-part-2; journal-hero/README (10-21); fix-package/game-fix-specs (10-16); MERGEABLE "Not ready" | orphaned | loop (branch `loop/journal-hero-redesign` `6862dee`); merge per item | Carter approved Option A 10-17/21. `treasure.js` on main still draws whip and boulder (film look Item 27 banned them). |
| B016 | Symbol walls: blurred grey blobs — show the real sign or swap in another | defects/blurred-symbols-rolodex (10-13); advisory 10-15 D4; folded-worklist B12; board.json | orphaned | loop; merge per item (visual) | Carter ruled D4. Same 5 .webp sheets on main. |
| B017 | Spirit Board rename leftovers: preview `<title>` and file name | decisions-2026-10-17-evening-batch §4; advisory 10-16 Q6; prep-2026-10-28/spirit-board-rename/SPEC; folded C | **done 2026-12-20 run 07:12** (on `staging/ready-line`: `<title>Spirit Board</title>`, file now `handoff/previews/spirit-board.html`, manifest-v2 row 9 path updated; 0 "ouija" left in the file; loads headless, no script errors) | loop (staging-only paperwork, no site change) | `handoff/previews/ouija-board.html` still exists. Carter ruled "Spirit Board, never Ouija" (evening batch §4); only the factual uses on ch36 and eras/09 are open (site-stale-fixes 10-29 item 4, D12). |
| B018 | Debate Hall preview safety (bookmark rebuilt without raw HTML, compare-well quotation marks) + base spec "fifteen stations" → 16 | advisory 10-15 D14, 10-16 #10; folded-worklist B4/B8; prep small-defects-part2 | orphaned | loop (preview + spec only) | Spec part done 2026-12-20 (run 02:27). Preview safety part done 2026-12-20 (run 02:44, on `staging/ready-line`): `handoff/previews/debate-table-3d.html` bookmark now stores plain-text entries and rebuilds them with text nodes (old raw-HTML tokens are not restored); the three compare-well PARAPHRASE lines lost their quotation marks (Socrates, Nagarjuna, Nietzsche). Checked headless: round trip, planted-markup tokens render as text, no script runs. Closed unless review finds otherwise. |
| B019 | Delete the last already-merged branch `claude/session-start-ikztvo` | decisions-2026-10-25-cleanup A; archive/branches-merged-2026-10-25.txt | held-by-gate | Carter by hand (sessions get 403; the loop never deletes) | 67 of 68 already gone |

## P2 — honesty and source fixes

| ID | What | Sources | State | Gate / owner | Notes |
|---|---|---|---|---|---|
| B020 | **Re-source the 177 open sole-source flags** (93 pages; register SF01–SF93 below) | order-2026-11-11-wikipedia-strip item 5; decisions-2026-11-15 a-prs-yes-wikipedia; strip reports 11-15 | orphaned | loop, one page per PR; Carter's per-item yes for religious chapters | Done so far: #167, #168, #171, #172, #177, #179, #180 (16 flags). Nothing since 11-17. STATUS queued next: ch24 Tantra, ch25, ch32, ch36, ch37 99, ch40. Contested first (18/21, 24/52, 25/59, 32/82, 50/118). |
| B021 | ch01 flag 121 and V90 flag 157: "some accounts say a third" — find a source or soften the wording | strip-10 review F1; strip-11 review F1; STATUS l.663–664 | needs-Carter → D4 | Carter | Still on main (chapters.js; vault/v90, docs/vault/ark-tablet.html) |
| B022 | ch49 Sacred Kingship: one real error (Japan's emperor did not renounce the sun-goddess descent in 1946) + 3 wording fixes + the "figures discussed here" box label | decisions-2026-11-07-reclear-ch49-RULING; order-2026-11-09-reclear-ch49; reply 2026-11-15-run-0442; STATUS Needs Carter 11-15 | needs-Carter → D3 | Carter: a fix all four / b hold; box a/b/c | "renounced in 1946" is still live. Highest-value honesty item waiting on Carter. |
| B023 | ch39: Baphomet first printed 1854 (page says 1856); Satanic Temple founded 2012 per Britannica (page says 2013) | STATUS Needs Carter "Satanism chapter sources, PR #167" second question | needs-Carter → D5 | Carter: a fix both / b leave | #167 merged; this sub-question never answered |
| B024 | ch01: drop "and Wikipedia" from the 1985 prose line | reply 2026-11-15-run-1837-wikipedia-strip-10 | needs-Carter → D5 | Carter (ch01 prose change) | Never put to Carter before; JC alone supports 1985 |
| B025 | Small-defects part 2, chapter corrections: ch08 omphalos maxims, ch29 equinox intent, ch42 contested backfill claim; review debts on #43 and #66 | CURRENT 2026-10-26 (Pilgrimage batch 1); prep-2026-10-28/small-defects-part2/SPEC; claude-ready-line §7 | orphaned | loop; per item (chapter text) | #66 merged via #94 with its own review, so that debt may be met (unclear) |
| B026 | Errata page **in the Vault** (Carter, evening batch §3), linked from Methodology (advisory D10); the Shamanism correction waits on it | decisions-2026-10-17-evening-batch; advisory 10-15 D10, 10-16 Q16; prep errata-page/SPEC; folded C | orphaned | loop builds; merge = Carter's yes (new page) | Not on main |
| B027 | Proofread fixes: British spelling in chapter text; one wording for the Buland Darwaza inscription | book-proofread-site-corrections-2026-11-04 | orphaned | loop; class (c) wording fixes | chapters.js has both "upon it" and "on it" |
| B028 | Grimoire preview lore flags: Pythia's bay-chewing marked as lore, Harner named and flagged, Culpeper attributed, "not an instruction" note above the circle rite | advisory 10-16 #26; folded-worklist B10 | **done 2026-12-20 run 07:26** (on `staging/ready-line`: Pythia line marked literary lore; Culpeper named with *The English Physitian*, 1652; "Not an instruction" note above the rite, "same way in coven after coven" softened; no Harner mention left in the file; headless 0 script errors) | loop (preview, staging only) | `witch-s-grimoire.html:722` still states it as fact |
| B029 | Small defects: zodiac `dispose()`; primary-source audit of the 12 zodiac glyphs before any floor/medallion use; Oracle Bones wording; exhibit fonts; Bagh-chal diagonals and "standard board" claim | priority-by-value 10-17; advisory 10-15 D8; folded-worklist B5/B15; atlas-audit F8; claude-ready-line §7 | orphaned | loop (dispose, wording); glyph audit needs a researcher, owner loop | Run 02:44 (on `staging/ready-line`): zodiac `dispose()` clears the host only (`handoff/integration/zodiac-glyphs.md`, note in its caveats; node check: mount, dispose, disposeAll, remount); Oracle Bones v3 wording guard (tag "Interpretive study"; traced by hand, not from the scan; positions approximate). Still open: the 12-glyph primary-source audit (researcher), exhibit fonts. Bagh-chal fixed in a handoff preview only. ⚠ band: part 07 P1, part 02 P5. |
| B030 | Symbols provenance registry (sign, tradition, dates, source, evidence badge) | advisory 10-15 D7; folded-worklist B16; claude-ready-line §16 | orphaned | loop | No registry file on main |
| B031 | Statue credit facts still owed by Muse: Isis face credit (C1), Socrates scan source (C2), Isis licence page unconfirmed | decisions-2026-11-09-carter-yes-merge-134; weekly audit 11-28 "Questions" | held-by-gate | atlas sends the facts; loop fixes in place (class c) | Credit lines live via #143 |
| B032 | Re-check the Game-Asset Pack One (Proven Seven) listing disclosure after the Pilate Stone texture and upright fixes | CURRENT #176 entry (11-17); decisions-2026-11-16-carter-pilate-stone-yes; pilate-stone-texture-fix-order; order-2026-11-15-pilate-orientation | orphaned | atlas (store listing) | "Owed by atlas"; no record. ⚠ band P2 (parts 01/10) vs P5 (parts 02/04). |
| B033 | ch61 and ch62 verdict labels in old wording | verdict-headings-unify-order (11-07) | done | — | Done by ruling: Carter answered "a, leave them" on verdict-heading variants (`decisions-2026-11-08-verdict-variants-a.md`). Part 05 had it "unclear". |
| B045 | **Kind B:** 209 "could not open / search only" lines across 146 source logs, to be re-read at review | `sources/*.md` on main (part 09 method) | orphaned | reviewer + loop (re-read pass, worst logs first: ch01 7, Göbekli Tepe 5, V53/Delphi/Chichen Itza/fauna pilot/ch70 4 each) | Aggregate row; approximate count by line |
| B046 | **Kind C:** 113 of 193 source logs over 20% Wikipedia (checker warning) | review-checks.js on main | needs-Carter → D6 | Carter/atlas: does the 20% rule still apply to logs now page lists are clean? | Live pages show 0 Wikipedia links. B003 removes only the named lines. |

## P3 — site and museum build-out (queue order)

| ID | What | Sources | State | Gate / owner | Notes |
|---|---|---|---|---|---|
| B034 | VR room sounds uneven (very loud, very low, static) | field report 11-16 #8 | orphaned | VR loop (vr-audio-brief) | Not in VR-STATUS Next |
| B035 | VR performance follow-ups: ground culling bounds (plant scatters, creatures); cut the Spine's ground into ~10 m pieces; identify scene children "108"/"109" | VR-STATUS Next 7–9 | held-by-gate | VR loop, after B008–B012 | GPU headroom tight |
| B036 | VR piece 3: contact shadow and visible load path for the glass deck; pit graded darker | order-2026-11-15-vr-buildout | orphaned | VR loop | — |
| B037 | VR piece 4: Start Here practice ring; one-handed and gaze-only acceptance passes | order-2026-11-15-vr-buildout | orphaned | VR loop | G4 curtain cancelled (Keep Egypt open) |
| B038 | VR pilot Phase 0 exit: the remaining acceptance criteria (spatial audio emitters, reverb, caption bus, 4 mute buses; comfort presets + settings stele; book (X) and Y-return) | vr-pilot-spec §5; vr-audio-brief; vr-comfort-brief; vr-interaction-spec; vr-architecture; vr-performance-budget; vr-artistry-addendum; vr-expert-walkthrough | orphaned | VR loop | Gates VR Phase 1 (B110) |
| B039 | VR readings later steps (near-field poke, A-button select, verbatim era plaques, light beam); day/weather later steps; more creatures (each needs a source) | VR-STATUS Next 10–11 | parked | VR loop, later; artistry part to Carter | Not scheduled |
| B040 | Ground-at-your-feet roll-out beyond the pilot rooms | decisions-2026-11-16-carter-ground-at-your-feet | held-by-gate | Carter's headset walk of the pilot, then VR loop; per item | Pilot live (#169/#170/#174/#178) |
| B041 | Arcade easter-egg door (hidden symbols, Bronze Age) cannot be opened in VR | field report 11-16 addendum | needs-Carter → D9 | Carter/atlas: is it in pilot scope? | #188 made relic labels tappable, not symbols |
| B042 | Pilgrimage start-position snags: Alexandria section I faces a column (P-1); Qumran Cave 1 starts at a blocker (P-2) | audit-first-order; health report 2026-11-07 | orphaned | loop (class b bug fix) | No fix commit |
| B043 | Museum fix batch item 7 remainder: text version on demand while 3D runs (toggle); Alexandria return portal | order-2026-11-01-museum-fix-batch 7; inspection-detail-pass A3; STATUS Next i3 | orphaned | loop | Return portal ties to D10 (museum portals to the walks) |
| B044 | Museum fix batch item 8: E-key reliability in Pilgrimage; bigger tap boxes for distant markers (Angkor, Borobudur) | order-2026-11-01-museum-fix-batch 8 | orphaned | loop | — |
| B047 | Tour-step framing: blank steps (Borobudur, Great Pyramid), Alexandria column + wall frame, WALK ON unified with the Guide + step counter, Mogao sequence after a Guide jump | inspection-detail-pass A2; supplement artist + designer walks 11-01 | orphaned | loop | — |
| B048 | Markers and the vestibule diamond sit on sign text ("YOU") | inspection-detail-pass A5; artist walk; designer fix 4 | orphaned | loop | — |
| B049 | Arcade return loses the visitor's room; Papyrus "Unroll it" control does nothing visible | inspection-detail-pass A6, A8 | orphaned | loop | — |
| B050 | Greece room first-frame void; planetarium bar stays over the Directory | supplement-2026-11-01-designer-walk | orphaned | loop | — |
| B051 | Failed exhibit download leaves "Loading…" with no retry or message (#107 follow-up) | STATUS In progress #107; Next i3 | orphaned | loop (class b) | Not re-verified on main |
| B052 | Museum brightness: measure, retune dark rooms, phone-brightness grade (Rotunda first), before/after | decisions-2026-10-17-museum-brightness; supplement-2026-11-01-rotunda-darkness; presence-pass item 5 | orphaned | loop; accepted only by Carter's eye on his phone | Kit phone grade #119 not applied to rooms |
| B053 | Presence Pass: figures as figures (Greece, Persepolis bulls, Borobudur), Göbekli pillars, room identity, un-repeated surfaces, cinematic light; absorbs detail pass B1–B7, the C checks, artist/designer scope; probably also the 10-15 ambiance + water shader recipe | order-2026-11-01-presence-pass; inspection-detail-pass; advisory 10-15 addenda | unclear | loop; per item (visual) | Only the Cave 4 proof wall is live (#122, #148); nothing since 11-08 |
| B054 | Iron Age hallway (Wing III) up to the Rotunda's design floor | order-2026-11-08-iron-age-hallway-floor | orphaned | loop; merge per item | Fell out of Next after 11-09 |
| B055 | Symbol walls for Wings I, VII, VIII, IX; Phoenician and Hebrew added to Wing III | inscribed-walls-order-2026-11-04; folded-worklist B12; board.json; audit-first-order Step 6 | orphaned | loop; atlas re-reads the sets before done | `style.js`: walls only in II–VI |
| B056 | Egypt room floor grid cuts through the pond | note-2026-11-01-egypt-pond-grid | unclear | loop: check from Carter's screenshot view | #169 reworked Egypt ground; Carter called Egypt floors "perfect" 11-22 — may be gone |
| B057 | Ambient creatures keep their spacing (no clumping, no passing through) | same note, addendum | orphaned | loop | No separation logic in `fauna.js` |
| B058 | Museum and games drain the phone battery: rest when still, phone frame cap | note-2026-11-01-phone-battery-weight; order-2026-11-22-performance-critical | orphaned | loop | — |
| B059 | Room registry fields (date bands, practice markers, plaques); Directory count 76 → 83/84; a different hint for each wing | folded-worklist B17; advisory 10-16 #6/#25 | orphaned | loop | Date bands are also a stream-engine precondition |
| B060 | Directory public scorecard + "Not Yet Housed" register | council-rulings-2026-10-20 16 | orphaned | loop; Carter's yes (new feature) | Yoruba part done (#102) |
| B061 | Arcade playability floor: opening screen teaches, difficulty, undo, tutorial; Yut 2v2, Konane, Pachisi 4-player | priority-by-value 10-17; folded-worklist B19; prep playability-floor/SPEC; STATUS Next 7 | orphaned | loop, in parts; ships on Carter's go | Tap targets done (#86, #100, #104) |
| B062 | Site speed fixes B–E: self-host fonts, load the manuscript viewer only when used, one data entry per Vault page, load search on demand | site-speed-finding 10-18; research/site-speed-diagnosis-2026-10-24; decisions-2026-10-24-batch-six 2; performance-critical 11-22 | needs-Carter → D8 | Carter: each needs its own yes | Fix A live (#76); Google Fonts still on 218 pages. ⚠ band P2 (part 04) vs P3 (part 08). |
| B063 | "Step 6" queue lanes: conveyor remainder (Museum Shop = B101, inscribed walls = B055, site corrections = B025/B042) | audit-first-order Step 6 (11-05) | unclear | loop/atlas: find the conveyor order | Only the conveyor remainder is not covered elsewhere |

## Folded 2026-12-20 (build loop run 02:07): Muse/atlas files staged 2026-12-10 → 12-17

Read in full or in their heads by run 02:07; none was in this file before. "Carter ruled" claims below are as the atlas files record them; no `handoff/decisions-*` file carries them unless named.

| ID | What | Source | State | Gate / owner | Notes |
|---|---|---|---|---|---|
| B123 | Room audit fix 1: sound button and Save as PDF at touch size | `fix-2026-12-10-room-audit-fixes.md` 1 | **built: PR #229** (with B126) | loop; review, then Carter per item | Bug fix (CLAUDE.md pre-approved to build) |
| B124 | Room audit fix 2 / C2: Vault viewer and exhibit controls at touch size | same, 2; `note-2026-12-14-vault-viewer-controls.md` | **built: PR #230** (stacked on #229) | loop; review, then Carter per item | Inline tappable words left as they are (WCAG 2.5.8 inline exemption) |
| B125 | Room audit fix 3: JSON-LD on 34 room/index pages; og:image on 13, og:title/description on 12, canonical on 1 | same, 3; `note-2026-12-14-schema-pattern.md` | **built: PR #235** (run 06:48, stacked on #233 + #230; JSON-LD on 25 pages, og text on 12; og:image left for Carter's picks) | loop (fix); review, then per item | Re-measured on main `180bd08a` (run 02:44): 26 indexable pages with no JSON-LD (404, about, compare, eras, methodology, museum, pilgrimage index + 11 sites, rotunda ×4, symbols, themes, traditions, vault); 14 no og:image (404, museum, 8 sites, rotunda ×4); 12 no og:title/description (8 sites, rotunda ×4); 0 missing canonical. Deferred this run: it rewrites `tools/build-pages.js` and the Pilgrimage pages, the same files as #233 (and #229/#230 touch `index.html`); build it after those land, or stacked on #233. |
| B126 | Room audit fix 4: homepage sideways scroll and the Simple version pill over the first door | same, 4 | **built: PR #229** | loop | — |
| B127 | Strip the "pending review" labels site-wide; rewrite methodology/about to match | `fix-2026-12-14-pending-review-sitewide.md`; room audit fix 5 | **needs-Carter** | Carter | Contradicts CLAUDE.md "Publishing Policy" (tag mandatory until Carter clears) and review-checks; clearing a pending tag is never by class. The "Dec 7 ruling" it cites is NOT FOUND in any `handoff/` file (`fix-2026-12-07-site-audit-gaps.md` is not in the repo). The about.html "text is withheld" claim may be a true honesty error on its own: check and fix as class (c) once Carter answers. |
| B128 | Cemetery flagship: the Remembrance Experience (Direction 15) | `package-2026-12-15-cemetery-flagship.md`, `amendment-2026-12-15-…`, `correction-2026-12-15-…` | **needs-Carter (confirm start)** | Carter, then loop phase by phase | Package says first build after the 12-19 merges by Carter's order (atlas record; no decisions file). New feature, personal family imagery, multi-phase: the loop asks once before Phase 1. |
| B129 | Shop links: storefront page + per-page doors out to Gumroad/Printify | `package-2026-12-14-shop-links.md`; `note-2026-12-14-shop-links-amendment.md`; `fix-2026-12-16-vault-sourcebook-gumroad-slug.md` (slug `l/rjfnl` dead → `l/dfdvio`) | **needs-Carter** | Carter (money/accounts rule), then loop | Use the corrected slug if built |
| B130 | Discovery doors: previous/next chapter at each chapter foot; podcast door on the homepage; onward doors at the museum directory foot | `fix-note-2026-12-15-discovery-doors.md` | **needs-Carter** | Carter (new feature), then loop | Podcast URL not in the note |
| B131 | Pilgrimages environment pass (11 open sites) | `package-2026-12-14-pilgrimages-environment-pass.md` | held-by-gate | after B125, per land; merge per item | Visual pass: frontend-design skill not installed in loop sessions |
| B132 | Pilgrimage: a site's own relics opened as a fallback shape (engine and 14 section files imported `museum/relics.js?v=2`, the inspector `?v=3`) | review run 02:36 (#232); STATUS 0jz (2), where it was called "B131" by mistake (B131 is the environment pass) | built | loop (fix); merge per item or class (b) after independent review | PR #233 (`loop/pilgrimage-relics-v3`, stacked on #232), run 02:44: reproduced headless, fixed, all 15 site pages checked. Waits on independent review and #232. |
| B132 | Games bundles: Royal Game of Ur v2, Senet Transport v3, Oracle Bones, Casting Table v2 | `bundle-2026-12-14-*.md` | held-by-gate | atlas pushes the build files | Builds live in atlas's workspace (`~/workspace/…`), "NOT PUSHED"; the loop cannot reach them. Each is a new game: Carter per item |
| B133 | West Over Sea: design write-up and curator rulings | `package-2026-12-14-west-over-sea.md`; `decisions-2026-12-14-west-over-sea-curator-rulings.md` | parked (build not authorised) | Carter's Sitting 2 (ship/town names) | Package itself says the build waits |
| B134 | Other 12-14 notes: games family queue, free-locomotion packaging, structural-unit packaging, template-ready gate, VR war room, VR workshop hosting correction | `note-2026-12-14-*.md` | unclear | atlas / VR loop | Process notes; no site build named |

## P4 — commissioned builds, in commission order

All are new builds: the merge always needs Carter's per-item yes.

| ID | What | Commissioned | Sources | State | Gate / owner | Notes |
|---|---|---|---|---|---|---|
| B064 | Debate Hall: solo debate room, atlas table, persona packs; debate engine (107 corpora, turn cap, quote-catcher), Talking Museum answer rule | 2026-10-13 | debate-hall-spec; priority-by-value 6; council 13/14a; folded-worklist B21–B22 | orphaned | loop; translation-licensing review first; Carter's yes | ⚠ spec says "no winner ever"; council 14a (newer) says a clean winner |
| B065 | Grand Directory: Rotunda wayfinding map, "you are here", route plotting; floor plan / advisory D10 location | 2026-10-13 ("keep going" 10-17) | grand-directory-spec; claude-ready-line §12–13 | orphaned | loop | Never cited in STATUS |
| B066 | Zodiac wheel set into the Rotunda floor | 2026-10-13 | rotunda-zodiac-floor-spec | orphaned | loop; glyph audit (B029) first | — |
| B067 | Urantia Book chapter + Wing IX room | 2026-10-13 / "keep going" 10-17 | urantia-room-spec; research/urantia-book-research-report; decisions-2026-10-17 #13; corrections-v2 C1 | orphaned | loop (chapter) / atlas (room); trademark legal review before build; Carter publishes | ch84 is now Yoruba: needs a new number |
| B068 | Royal Game of Ur museum exhibit, then nine more (Senet, Astrolabe, I Ching, Antikythera…) | 2026-10-13 | agent-systems-config; claude-ready-line §9 | unclear | Carter/atlas: overlaps armory batch 1 (B077) | handoff/exhibits v1 superseded (`e407fa98`) |
| B069 | Arcade "keep both": add the 25 historical games, dropdown, bigger hidden room with all 37, kiosks; wave 3 board games (15, staged) | 2026-10-15 / 10-17 | advisory 10-15 D2; folded-worklist B18; claude-ready-line §11; exhibits/wave3 | unclear | atlas decides the route (armory round or Arcade); Carter | Arcade has 11 games; #184 changed placement; 4 of wave 3 are Gumroad products |
| B070 | 900 Theses room + debate-table Station 16 (spec patch, Gates A–D: Farmer/Copenhaver extraction, licensing, manifest, browser) | 2026-10-16 ("top priority"; hold lifted 10-20) | nine-hundred-theses/*; decisions-2026-10-17 #15; council 14b; corrections-v2 C8; claude-ready-line §3 | held-by-gate | Carter's intake ruling (D12), then loop spec work | ⚠ board.json says parked (10-17); STATUS says hold lifted (council 14b) |
| B071 | Build program: Scythian gold stag, Tabula, Awithlaknannai, Sort the Seals, Mithraeum, Fire Temple, Langar, cave wall; 10-18 previews sweep (Zodiac glyphs v2, Grimoire v5, Emerald Tablet, Mehen v2) = armory batch 2 | 2026-10-16 / batch 2 10-28 | claude-ready-line §8; armory-batch-2/BATCH-2-MANIFEST; previews-sweep/SPEC; integration/zodiac-glyphs | held-by-gate | behind armory batch 1 (B077); Fire Temple, Langar, Awithlaknannai need a sensitivity review first | Stag and Tabula previews exist but sit in no batch: atlas to place them |
| B072 | Museum renderings M1–M16 (generic book, Codex Gigas, Zohar…) and relic fixes outside any batch (Ring of Solomon, Wheel of the Year, I Ching full match, RF-1/RF-4, Mehen) | 2026-10-16/17 | fix-package/relic-fix-specs; folded-worklist B13/B14; atlas-audit | held-by-gate | atlas builds them Muse-side first (operating split 1), loop takes finished rounds | Sensitive ones are D11 |
| B073 | Fit-loop build method, game-engine evaluation, endless-tree museum, Easter egg per chapter | 2026-10-16 | decisions-2026-10-16 5–7; claude-ready-line §4–6, §15 | unclear | Carter/atlas: still wanted? | No record anywhere since; may have been dropped quietly. Room eggs are parked. |
| B074 | Relics 2–4: Crown of the Kandake, Etruscan bronze mirror, Crown of Thorns revamp (Gospel Crown) | 2026-10-16/17 | briefing-2026-10-18-relic-catchup; prep relics-2-to-4/SPEC; build-program #2,3,12; relic-fix M3 | orphaned | ⚠ owner: part 08 says loop (prep spec on file), parts 01 say atlas (relic builds Muse-side since 10-26). Proposed: atlas | Crown of Thorns also needs the sensitivity review (D11) |
| B075 | Treaty of Kadesh tablet as an Egypt-room exhibit | relic 2026-10-17, placement 2026-10-28 | prep treaty-kadesh-placement/SPEC; build-program #1; MERGEABLE "Not ready"; loop-priorities item 4 | orphaned | loop builds; Carter's yes to merge | Carter: "looks right for now" 10-25. ⚠ part 08 banded it P1. |
| B076 | Witness moment for every room; Rotunda as a rotating featured showcase; the philosophers' own museum area | 2026-10-20 | council-rulings-2026-10-20 4, 5, 13 | orphaned | atlas stages specs; Carter's yes per room | Philosopher nodes are on the stream-engine parked list |
| B077 | Armory batch 1: rebuild the 10 approved pieces (Ur, Antikythera, Senet, Hnefatafl, Oracle Bones, Library Rescue, Astrolabe, Magnum Opus, Mehen, I Ching) under the Rework Standard, Antikythera v2 + Senet v2 truth fixes first; carry atlas-audit T1–T7 | 2026-10-25 (auditor gate met 10-31) | decisions-2026-10-25-armory-intake; games-handoff-brief; loop-priorities item 3; prep batch1-proof-pack; atlas-audit | orphaned | loop; Carter's yes per round | `handoff/armory/batch-01/` staged; STATUS Next 13; nothing on main |
| B078 | Live links to the real relics (scan, museum page, live camera) | 2026-10-25 | decisions-2026-10-25-armory-intake-and-relic-links; prep relic-links SPEC + REGISTER | orphaned | loop builds; going live needs Carter's yes | `scans.js` covers 11 scans. ⚠ part 08 banded it P1. |
| B079 | Pantheon characters (~200) and Pilgrimage sites (100+) intake | 2026-10-25 | decisions-2026-10-25-armory-intake | held-by-gate | atlas sends batches after the armory | Nothing sent yet |
| B080 | The Keeper's Table: browse, short clips, play-test 3 works in progress, candle reviews kept on the visitor's device | 2026-10-30 | keeper/bundle-18/keeper-table-design | orphaned | loop, after Keeper integration (B083) | OQ-1 (11-01) changed the 10-30 design: the Table is a performative copy of his desk |
| B081 | Divine Casualties live-game upgrade, 12 steps (sound first; feel fix; step 12 art at Carter's per-god verdict); maybe the magic/gunfire/lightning effect sets | 2026-10-31 | order-2026-10-31-divine-casualties-upgrade; fix-package/game-fix-specs; advisory 10-15 addenda | orphaned | loop, one PR per step | Was STATUS Next 17b; no step on main. Full rebuild stays parked. |
| B082 | Keeper production pass 2: woven goldwork, finished hands, stronger wake, heavier drape, glide when walking | 2026-11-01 | order-2026-11-01-keeper-bench-v2; -keeper-glide; keeper/bundle-18/SCOPE; decisions-2026-11-01-keeper-pass1 | orphaned | loop; merge per item | Pass 1 live (#103) |
| B083 | Keeper enters the museum (phase 1): rounds, found via Raven + wake, comes when called, intros from records, Grader as shadow companion, private study log, Raven candle-snuff egg; also in VR (VR piece 5) | 2026-11-01 | decisions-2026-11-01-keeper-findability; archivist-design §6; bubbled-agent-design; order-2026-11-15-vr-buildout piece 5; vr-fix-order #8 | held-by-gate | after B082; stage-first by Carter's design | Nothing named Raven/Keeper in `xr*.js` |
| B084 | Göbekli Tepe: dress the six inhabitant bases (Pilgrimage) | 2026-11-03/04 | gobekli-cast-package-order | held-by-gate | atlas supplies the bench file (not in the repo) | — |
| B085 | Pack six: Ur production pass part 2 (tomb world) + Hnefatafl, Mancala, Bagh-Chal, Fanorona, Pachisi rebuilds; swap the files into Gumroad | 2026-11-04 | games-visual-upgrade-order-2026-11-04; pack-six-rebuild-swap-order; pack-six/README; decisions-2026-11-08-carter-yes-132 | orphaned | loop builds; atlas/Carter swap (store account) | Ur part 1 live (#136); #132 merged |
| B101 | The Museum Shop page (two doors, store links, Sourcebook card with no link) | 2026-11-04 | museum-shop-build-order-2026-11-04 | orphaned | loop; re-check Gumroad links at build | ⚠ atlas approved it under delegation; CLAUDE.md says new features need Carter's approval → D13 |
| B086 | Rök Stone page photographs (4 of 5 faces licence-verified, second narrow side open) + Rök video Vault source pointing to the page | 2026-11-06 | rok-decoding-page-order 7–8; rok/rok-stone-photo-log (11-09); decisions-2026-11-08-carter-yes-127 | orphaned | loop; merge per item | Live page promises photos and has 0 images |
| B087 | Kailasa Temple at Ellora, walkable Pilgrimage site | 2026-11-09 | kailasa-pilgrimage-commission | held-by-gate | bench to Carter's phone first, then loop | `pilgrimage-data.js`: "queued" |
| B088 | Tracking-proof bench page on the live site | 2026-11-11 | order-2026-11-11-tracking-bench-site-host | held-by-gate | atlas stages the 12,265,059-byte file | ⚠ the 2 MB file limit in review-checks would fail it: needs Carter's exemption or another route (D13) |
| B110 | VR Phase 1 (Axial Age + Prehistory wings), Phase 2 (all rooms, theme rooms, living-exhibit docking) | reopened 2026-11-01 | vr-roadmap; vr-decisions DG-1/3/4 | held-by-gate | Phase 0 exit (B038); Carter + Lorekeeper on the aniconic Second Temple room; wave order | — |

## P5 — everything else, oldest first

| ID | What | Sources | State | Gate / owner | Notes |
|---|---|---|---|---|---|
| B089 | Fighter's new moves (keep or notes); games plan later phases (3D etc.) | CARTER-TO-TRY §3 + decisions (10-11) | unclear | Carter | No reply found; the Divine Casualties rebuild is parked |
| B090 | Founder-only blockers: analytics token, repo description, Kit email account (sign-up hidden), V76 translation | CURRENT "Blockers" | needs-Carter → D14 | Carter (accounts) | Default-branch blocker is cleared (GitHub says `main`) |
| B091 | Weekly games detail pass (one honest comparison a week) | fix-package/weekly-detail-pass-program (10-16) | unclear | loop, or Carter says the 11-01 detail-pass order replaced it | — |
| B092 | Muse-side housekeeping and programmes: Anansi demo, stale video cron/job texts, delete the old council playbook; chapter eggs, practice renditions, Solomonic ritual space, directory v2; ~20 video/audio pipeline findings | addendum-2026-10-17-video-and-flow §3/§6; decisions-2026-10-16 9; corrections-v2 C5/C7; takeover-batch 6; decisions-2026-10-17; advisory 10-15/16; specialist-briefs; folded D | unclear | atlas (outside the repo; deletion needs Carter's go-ahead) | Cannot be checked from the repo |
| B093 | Loop log + ratchet tests for each speed fix | addendum-2026-10-17-loops-spec acceptance list | unclear | loop | VR frame harness (#181) is related |
| B094 | Games differentiation (each family member feels distinct) | games-differentiation-brief (on PR #59) | orphaned | atlas: say which games are in scope | — |
| B095 | Standards board stale since 2026-10-19 | standards/board.json | orphaned | loop refreshes it, or Carter retires it | Many items it shows open are done |
| B096 | relics.js never frees GPU memory: check for a leak, fix if real; audio standard (volume control, per-room levels, text equivalents); all-games audit; one decision log | folded-worklist B11, B20, B23, B24 | orphaned | loop | 0 `dispose` in relics.js; no volume control in sound.js |
| B097 | Library Rescue and Magnum Opus as live games | decisions-2026-11-21-games-placement | held-by-gate | in armory batch 1 (B077) | Only for B014's sake |
| B098 | Base64-encoded handoff notes rewritten as plain text (H-1): nudge-2026-10-18-1330, nudge-2026-11-07-1520, order-2026-10-31-keep-moving-night, wake-2026-11-07 | atlas-inputs-2026-11-08; health report | orphaned | atlas | — |
| B099 | Front-door v4 photo provenance note | front-door-v4/IMAGES; CURRENT 11-08 | orphaned | atlas (optional) | Photos live via #133 |
| B100 | Stage the constitution set (00–09 + INDEX); stage the Visual Floor and Cinematic Floor documents; rendered-proof gate for visual PRs | constitutions-staging-note-2026-11-04; visual-floor-plan-staging-note Lifts 1/3/5 | orphaned | atlas; the proof-gate rule change needs Carter's yes | Only covering notes are in the repo |
| B102 | True-source scan connections (Smithsonian, Met, British Museum) via Import Guard | visual-floor-plan-staging-note Lift 4 | held-by-gate | Carter's approval per connection | Candidates only |
| B103 | Vol VIII room range "R-67 to R-73" | book-proofread 11-04 item 6; yoruba-room-registry-fix | held-by-gate | registry room numbers | atlas closes the book side |
| B104 | Thread digests: `handoff/digests/` never created | thread-digest-rule (11-07) | unclear | atlas/loop: does `replies/` count? | — |
| B105 | Museum ziggurat kiosk tap box (atlas Q1) | order-2026-11-01-vr-pilot-queued; STATUS Next 5b3 | unclear | loop confirms | Probably moot: #184 took games out of rooms |
| B106 | Narrow `.gitignore` `*secret*` (would hide a future "secret societies" chapter) | reply 2026-11-29-run-1543 | orphaned | loop (small PR) | `.gitignore` l.16 |
| B107 | Weekly audit, next run | reviews/AUDITOR.md | held-by-gate | loop, first run on/after Wed 2026-12-02 | Recurring; last 2026-11-28 |
| B108 | Remove the old-id compatibility table | decisions-2026-10-17-carter-answers-2; CURRENT; STATUS "Scheduled" | held-by-gate | date: on/after 2027-01-15; merge needs a yes | archive-games.js, track.js, arcade site.js, renamed.test.js |
| B109 | VR portals.js: the comment on room-check order is wrong | VR-STATUS | orphaned | whoever next touches portals.js | Harmless |
| B111 | Keeper phases 2–3 (Q&A from records, flat-site form, video presenter/podcast, voice audition) | archivist-design §6; SCOPE | parked | Carter's yes per phase | — |
| B112 | VR later: Pilgrimage sites walkable in VR with Living Sites inhabitants (**decided yes**, OQ-3 11-01, waits its own phase); relic pick-up (→ D9); WebGPU tier (Phase 2B); radiance tiers (DG-6 deferred) | vr-decisions OQ-3, DG-W1/W2, DG-6; vr-fix-order #6/#7; vr-roadmap 2B | parked | phase order (Pilgrimage); Carter's yes each for the rest | ⚠ parts 05/09 called the Pilgrimage part a new feature needing a yes; OQ-3 already gave it |
| B113 | Stream-engine paper inputs (voice checklist, theme cross-links, mapping audit, pathfinding/fallback specs) | decisions-2026-10-26-stream-engine; loop-priorities 5 | parked | last in line; preconditions first (Phaistos, Aleppo, wing date bands, 83/76 count) | — |
| B122 | Widen the merge-on-green standing order into the scheduled task and LOOP.md, or keep the per-item limits | order-2026-11-01-merge-on-green; STATUS Needs Carter | needs-Carter → D15 | Carter | Partly overtaken by class (b) (11-01) and the audit-fix approval (11-28 2a). Default (a) needs no work. |
| B114 | Standing parked list: protection charter D1–D4 + code-theft measures; email list; Pythia Pantheon entry; multilingual; Divine Casualties rebuild; ballgame; music; room eggs; Early China pilot; gallery docent; Pinterest meta-tag fallback; Socrates and Isis statue placement; Benin Bronzes scan; optional stricter IRS wording on ch39 | STATUS "Parked"; decisions-2026-10-17-charter-parked; protection-*; pinterest-claim-fallback; order-2026-11-09-rotunda-statue-change 4; CURRENT; ch39 review N1 | parked | Carter reopens | LICENSE/README legal name done by the 11-25 IP order (#193) |

## LAST — the Flood

| ID | What | Sources | State | Gate / owner | Notes |
|---|---|---|---|---|---|
| B115 | The Flood (film) | note-2026-11-22-full-backlog; order-2026-11-22-backlog-census bands | held-by-gate | last by Carter's ruling | No sweep found a build order or staged material for it in the repo |

## MP — museum multiplayer (held)

| ID | What | Sources | State | Gate / owner | Notes |
|---|---|---|---|---|---|
| B116 | Museum multiplayer / shared visits; VR Phase 3 (pilgrim lights, presence) and Phase 4 (Living Archive social layer) | field report 11-16 #4; note-2026-11-22-full-backlog; vr-roadmap 3–4; vr-decisions DG-5/7/8/9 | held-by-gate | atlas stages the design; backend money is Carter's (DG-5) | Commissioned 2026-11-21 per the backlog note |

## Done — closed since the sweeps, or found already settled

| ID | What | Evidence |
|---|---|---|
| B117 | #191 "a press on a plaque is always a press" (VR stick walking) | merged per item 21:49 UTC, `main` `b923d65a`, deploy 317 green (reply 2026-11-29-run-2143). Carter's headset re-walk is his own next step. |
| B118 | The backlog census itself | this file (Carter's order 11-22, "census first" 11-28) |
| B119 | ch61/ch62 verdict labels | see B033 (Carter "a, leave them", 11-08) |
| B120 | "Audit Fix 7: refresh Graphify data" (loop-priorities 10-31) | superseded: `.github/workflows/graphify.yml` now rebuilds the map on every merge to main (CLAUDE.md "Knowledge graph") |
| B121 | Twelve stale "Needs Carter" lines in STATUS that he already answered: 11-28 audit ×3 (1a, 2a, 3a); 11-22 session permissions (B, #186); games calls 1–4 + #184; ch32 #179 / ch33 #180; Wicca #177 / Pilate #176; statues to rooms + Rotunda reword; credit lines / V44 / Rök V36 link; revered-figure pictures #141; code map #150; PRs #130–#137 | decisions files named in part 10 "done" rows. STATUS → Needs Carter is now rewritten to drop them. |

(B033 is counted once, as done; B119 is its pointer and is not counted.)

---

## Where the records disagree

1. **STATUS → Needs Carter was stale**: it still asked the 11-28 audit questions, the 11-22 permissions question and all four games calls,
   all answered (B121). STATUS Next said "rest of games Item A waits on Carter"; it does not (B013).
2. **MERGEABLE** still listed #190 as waiting (merged 11-29 `ff4d4f8c`) and #121 (closed), #115 and #176 (merged) as "not ready".
3. **VR-STATUS** is behind (as of 11-28 21:05): still says re-sync #191 onto `f206d61a`. #191 is merged.
4. **CURRENT** "Needs Carter" and "Blockers" are October text; its "default branch is not `main`" blocker (and CLAUDE.md "Start here" 1)
   disagree with GitHub, which reports `main`.
5. **STATUS Next labels repeat** (0hg, 0hf, 0he, 0hd were each used on 11-22 and on 11-29).
6. **Pilate Stone size**: the 11-16 order and Carter's yes repeated "82 wide"; the stone is 82 tall x 65 wide; settled by 3a, main is right.
7. **Source-flag count**: 151 was right for the 1–167 register but missed 26 flags from strip parts 1–2; true count 177 (part 09).
8. **States**: B003–B007 are "held-by-gate" in part 10 (queued in STATUS Next) and "orphaned" in part 02; B008–B012 are "in progress" (parts 03/05), "held-by-gate" (02/10) or "orphaned" (09). Nothing is built for any of them and no branch has commits, so the ledger says orphaned; the owner column names who picks them up (loop / VR loop, both queued).
9. **Bands**: B002 (P0/P2/P5), B011–B012 (P1/P3), B018 and B029 (P1/P3/P5), B032 (P2/P5), B062 (P2/P3), B075 and B078 (P1/P4). Resolved here as stated in each row.
10. **Owners**: relics 2–4 (B074) loop vs atlas. **Rules**: Debate Hall winner (B064); Museum Shop approval (B101); the bench file vs the 2 MB limit (B088);
   900 Theses parked vs hold lifted (B070); footer visitor counter: main carries a hidden counter, the 10-26 ruling says "private only, no visible counter" (D14).
11. **Chapter clearances**: site-stale-fixes-2026-10-29 item 1 says Carter cleared 16 chapters + ch42 "REVIEWED" in a 10-27 batch, but no decisions file or
    `reviews/cleared.json` entry records it, and 20 chapters are still pending on main (D2).

---

## Carter's desk — every verdict the backlog waits on, in one place

**Answered 2026-12-06 (D1–D13, D15; D14 answered "yes" to all 13 recommendations: `decisions-2026-12-06-carter-d14-as-recommended.md`): `handoff/decisions-2026-12-06-carter-desk-d1-d15.md`.** Rows marked needs-Carter → D1–D13/D15 are now loop work under those rulings.

Recommended answer first. Short answers are fine ("D3 a, D4 a …"). Nothing here blocks the loop's own P1–P3 work.

| D | Question | Options | Rows |
|---|---|---|---|
| D1 | The planted-error test (it checks the reviewer) hasn't run since October, because the scheduled auditor can't save. | **a** have it restarted with the repository attached (recommended) · **b** leave it off (auto-pass stays off) | B002 |
| D2 | Pending tags. One record says you cleared 16 chapters + ch42 in a batch on 10-27, but nothing was written down and all 20 still show "pending". | **a** tell atlas which ones you cleared, the loop takes the tags off · **b** they're still pending, review later. Also waiting on a batch clear: Rök page, ch01 (Ark sentence), V89/V90, the breath walkthrough, the Qumran and Alexandria walks | B121 note, CURRENT, part 01/02/04/10 |
| D3 | ch49 says Japan's emperor gave up his sun-goddess descent in 1946. He didn't (he gave up being a "living god"). Plus 3 small wordings. | **a** fix all four (recommended) · **b** hold. Box label: **a** relabel on all chapters · **b** one line on ch49 · **c** leave | B022 |
| D4 | ch01 and the Ark Tablet page say "some accounts say a third" with no source left. | **a** soften to what the sources say (recommended) · **b** loop hunts a source first | B021 |
| D5 | ch39: Baphomet first printed 1854 (page says 1856); Satanic Temple founded 2012 (page says 2013). ch01: drop "and Wikipedia" from one line. | **a** fix all three (recommended) · **b** leave | B023, B024 |
| D6 | 113 source logs (the behind-the-scenes research notes, not the pages) are over 20% Wikipedia. The pages themselves show none. | **a** the 20% rule covers page source lists only; the loop just removes the lines the audit named (recommended) · **b** clean the logs too | B046, B003 |
| D7 | Qumran Cave 4's inner passage has the same half-cut doorway that was fixed at the entrance. | **a** fix it the same way (recommended) · **b** leave | part 10 |
| D8 | Four site-speed fixes (fonts, manuscript viewer, Vault data, search). | **a** yes to all four, each still reviewed and merged one by one (recommended) · **b** ask me each time · **c** not now | B062 |
| D9 | VR asks from your walks that are new features: pick up relics; open the Arcade's hidden door in VR. (Walking the Pilgrimage sites in VR you already said yes to on 11-01; it waits its own phase.) | **a** a later VR phase, after the pilot fixes (recommended) · **b** start one now (say which) | B041, B112 |
| D10 | Museum doorways to the Qumran and Alexandria walks. | **a** yes · **b** no | B043 |
| D11 | Things held back for sensitivity: some symbol-wall signs, nine objects kept off chapter pages, chapter pictures for the James Ossuary / Jesus's Wife papyrus / Satanic Bible, the Shroud / True Cross / Black Stone / Crown of Thorns renderings; the grouped chapters (ch12, 14, 56, 61–63, 73, 75) and the sensitivity matrix. | **a** keep all held (recommended) · **b** review them one at a time with me | B072, B074, part 01/02/07 |
| D12 | Old open questions nobody answered (one disclaimer standard, whether the factual "Ouija" mentions on ch36 and the era 09 page stay (you already ruled the board itself is "Spirit Board"), practice renditions, insider review, translation licences, 900 Theses intake, Ring/Wheel rules, council setup, house-rule contradictions, ready-line v2 draft, figures for the Yoruba room). | **a** have atlas bring them as one short sheet (recommended) · **b** drop the ones you don't care about | B070, part 01/02/05/07 |
| D13 | New builds that need a rule from you: the Museum Shop (atlas approved it; the rules say you do); the tracking-bench page (its 12 MB file breaks the site's 2 MB limit); Debate Hall (winner or no winner). | Shop **a** yes · **b** no. Bench **a** allow the exception · **b** host it elsewhere. Debate **a** clean winner (newer council) · **b** no winner | B101, B088, B064 |
| D14 | Your accounts and small site calls: analytics token, repo description, email (Kit) account, V76 translation, store (Gumroad) swaps, footer visitor counter (hidden on the site vs "private only"), museum share picture, list or hide the Stonehenge / Golgotha / Ararat previews, museum buttons 36 or 48 px, Wing VI and the Arcade going live with no recorded yes, the pace of chapter pictures part 2 (and the 28 pages whose pictures are unverified), old ideas still wanted? (engine test, endless-tree museum, fit-loop), and deleting one old branch by hand. | One line each when you have a minute; none blocks building | B019, B073, B085, B090, part 01/02 |
| D15 | The 11-01 "merge on green" order: widen it so the loop merges more without asking, or keep today's limits (class yes for fixes, your yes for new builds). | **a** keep as is (recommended, nothing to do) · **b** widen it | B122 |

---

## Source-flag register (row B020): 177 open flags on 93 pages

From part 09. Numbers 1–167 are the strip register; P1-n / P2-n are the 26 flags from strip parts 1–2. Closed on main (16): 76, 86, 89, 98, 100, 101–105, 106–109, 110–111.

| SF | Page: flags | Source | State | Owner | Notes |
|---|---|---|---|---|---|
| SF01 | ch41 The Paleolithic: 5 flags (P1-1..5: Lion Man, Venus figurines, Blombos ochre, Neanderthal burial, Skhul) | run-0805-wikipedia-strip-01-02.md, 11-15 | orphaned | loop (re-sourcing, one chapter per PR) | off the 1–167 register |
| SF02 | ch42 The Neolithic: 1 (P1-6 megalith alignments, Stonehenge, Malta) | same | orphaned | loop | off register |
| SF03 | ch61 Aboriginal Dreaming: 1 (P1-7 songlines) | same | orphaned | loop | off register |
| SF04 | ch75 Siberian & Arctic Shamanism: 2 (P1-8 1728 fire, P1-9 Arjeplog trial 1687) | same | orphaned | loop | off register |
| SF05 | ch02 Egypt: 1 (P1-10 Letters to the Dead) | same | orphaned | loop | off register |
| SF06 | ch03 Mesopotamia: 4 (P1-11..14 Descent of Inanna, Hammurabi debate, divine numbers, Nisaba/Nabu) | same | orphaned | loop | off register |
| SF07 | ch04 Indus Valley: 1 (P1-15 Srinivasan/Atre critiques) | same | orphaned | loop | off register |
| SF08 | ch05 Early Vedic: 1 (P1-16 soma/haoma plant debate) | same | orphaned | loop | off register |
| SF09 | ch06 Zoroaster: 1 (P2-1 Faravahar meaning) | run-1242-wikipedia-strip-03.md, 11-15 | orphaned | loop | off register |
| SF10 | ch07 Pre-exilic Israel: 3 (P2-2..4 Kenite hypothesis, Khirbet el-Qom, Tel Dan/Ketef Hinnom) | same | orphaned | loop | sensitive chapter; off register |
| SF11 | ch08 Early Greece: 3 (P2-5..7 Eleusis, curse tablets, Greek alphabet/vowels) | same | orphaned | loop | off register |
| SF12 | ch09 Early China: 2 (P2-8 taotie, P2-9 Shang/Zhou human sacrifice) | same | orphaned | loop | off register |
| SF13 | ch58 Canaanite & Phoenician: 1 (P2-10 Canaanite roots of biblical imagery) | same | orphaned | loop | off register |
| SF14 | ch10 Second Temple Judaism: 1 (flag 1 personified Wisdom) | run-1610-wikipedia-strip-04.md, 11-15 | orphaned | loop |  |
| SF15 | ch11 Buddhism: 1 (2 Dharmachakra, aniconism, stupa, Gandhara) | same | orphaned | loop |  |
| SF16 | ch13 Rome: 3 (3 Bacchanalia, 4 imperial cult, 12 Lemuria beans) | same + #151 review N1 | orphaned | loop |  |
| SF17 | ch14 Celtic & Germanic: 4 (5 war-sanctuaries, 6 Nerthus/groves, 7 seeresses, 8 Coligny calendar) | same | orphaned | loop |  |
| SF18 | ch15 Classical Greece: 1 (9 unmoved mover) | same | orphaned | loop |  |
| SF19 | ch52 Jainism: 2 (10 sallekhana, 11 Mahavira/Tirthankaras) | same | orphaned | loop |  |
| SF20 | ch16 Early Christianity: 2 (13 Junia/Phoebe, 14 ichthys) | run-1633-…-05, 11-15 | orphaned | loop |  |
| SF21 | ch17 Gnosticism: 4 (15 Nag Hammadi find, 16 Gospel of Philip, 17 Emerald Tablet, 18 Abraxas/365) | same | orphaned | loop |  |
| SF22 | ch18 Roman Mystery Cults: 4 (19 Mithraism evidence, 20 Isis, 21 dying-and-rising god, 22 Julian/Theodosian laws) | same | orphaned | loop | 21 is contested; priority |
| SF23 | ch19 Rabbinic Judaism: 3 (23 Oral Torah/Judah ha-Nasi, 24 Beth Alpha/Dura, 25 Sefer Yetzirah/Merkabah) | same | orphaned | loop |  |
| SF24 | ch20 Mahayana: 2 (26 Indra's Net, 27 cult of the book) | same | orphaned | loop |  |
| SF25 | ch55 Manichaeism: 2 (28 Mani's scriptures/Āržang, 29 Cologne Mani-Codex) | same | orphaned | loop |  |
| SF26 | ch70 Pre-Islamic Arabia: 1 (30 "moon-god" polemic) | same | orphaned | loop | religiously sensitive |
| SF27 | ch21 Islam: 6 (31–36 Uthmanic codex, Isra/Mi'raj, kalam, Occultation, Aisha/Camel, Kharijites) | run-1638-…-06, 11-15 | orphaned | loop | 31 sensitive |
| SF28 | ch22 Patristic Christianity: 7 (37–43 Chalcedon, Apostolic Fathers, Marcion/canon, Origen, Desert Fathers, Great Persecution, Chi-Rho) | same | orphaned | loop |  |
| SF29 | ch23 Norse Paganism: 5 (44–48 Prose Edda, Yggdrasil/Ragnarök, runic magic, Gotland stones, Iceland's conversion) | same | orphaned | loop |  |
| SF30 | ch24 Tantra: 7 (49–55 incl. 52 pañcamakāra, contested) | same | orphaned | loop | queued next in STATUS L615; ch24 has only 3 source items |
| SF31 | ch25 Shinto: 4 (56–59 creation myth, honji suijaku, regalia, Kuroda debate) | same | orphaned | loop | 58 sacred objects; 59 contested, priority |
| SF32 | ch53 Tibetan & Vajrayana: 1 (60 Padmasambhava/Samye) | same | orphaned | loop |  |
| SF33 | ch54 Zen & Pure Land: 1 (61 Senchakushū) | same | orphaned | loop |  |
| SF34 | ch26 Kabbalah: 6 (62–67 Sefer Yetzirah paths, Tree/sefirot, PaRDeS, notarikon/temurah, Christian Kabbalah, Hasidei Ashkenaz/golem) | run-1727-…-07, 11-15 | orphaned | loop |  |
| SF35 | ch27 Sufism: 5 (68–72 incl. 72 anti-Sufism) | same | orphaned | loop | 72 sensitive |
| SF36 | ch28 Scholasticism: 1 (73 Five Ways, double truth, Llull) | same | orphaned | loop |  |
| SF37 | ch29 The Maya: 1 (74 Landa 1562) | same | orphaned | loop |  |
| SF38 | ch30 Bhakti: 1 (75 Alvars/Nayanars, Chaitanya) | same | orphaned | loop |  |
| SF39 | ch43 The Aztec: 1 (77 Tenochtitlan founding) | same | orphaned | loop |  |
| SF40 | ch44 The Inca: 1 (78 pachas, huacas, Taki Onqoy) | same | orphaned | loop |  |
| SF41 | ch31 Reformation: 3 (79 Marburg, 80 Beeldenstorm, 81 Hus) | run-1732-…-08, 11-15 | orphaned | loop |  |
| SF42 | ch32 Witch Trials: 4 (82 Malleus, 83 Bamberg/Junius, 84 North Berwick, 85 benandanti) | same | orphaned | loop | 86 closed (#179); 82 contested; queued in STATUS L615 |
| SF43 | ch33 African Traditional Religion: 5 (87 Ife, 88 Kongo/nkisi, 90 Nuer, 91 ATR category, 92 Ifá/Adinkra/Nsibidi) | same | orphaned | loop | 89 closed (#180); 88 sacred objects |
| SF44 | ch34 Sikhism: 2 (93 Guru Granth Sahib, 94 Waheguru/hukam) | same | orphaned | loop | scripture; with care |
| SF45 | ch63 Oceania: 1 (95 Tangaroa/Kanaloa) | same | orphaned | loop |  |
| SF46 | ch36 Spiritualism: 2 (96 Piper/white crow, 97 Kardec/Spiritism) | run-1750-…-09, 11-15 | orphaned | loop | queued in STATUS L615 |
| SF47 | ch37 Theosophy: 1 (99 Golden Dawn) | same | orphaned | loop | 98/100 closed (#172); STATUS L615 names 99 |
| SF48 | ch40 African Diaspora: 4 (112 Santería, 113 Lukumi v. Hialeah, 114 Candomblé/Umbanda/Palo, 115 voodoo-doll stereotype) | same | orphaned | loop | 110/111 closed (#168); living tradition |
| SF49 | ch47 Journeys to the Underworld: 1 (116 Inanna/Ishtar descent) | run-1837-…-10, 11-15 | orphaned | loop |  |
| SF50 | ch49 Sacred Kingship: 1 (117 Sapa Inca) | same | orphaned | loop |  |
| SF51 | ch50 The End of Days: 2 (118 Zoroastrian eschatology, 119 Islamic eschatology) | same | **built: PR #236** (run 07:26; review + Carter per item) | loop | 118 priority |
| SF52 | ch51 Sacrifice & Scapegoat: 1 (120 pharmakos) | same | orphaned | loop |  |
| SF53 | ch01 The Flood: 1 (121 "some accounts say a third") | strip-10 review F1, 11-15 | needs-Carter → D4 | Carter | still on main in content/chapters.js |
| SF54 | V02/V48 Qumran: 1 (122 Cave 1 manuscript list) | run-2247-…-11-vault + strip-11 review (renumbered N+1) | orphaned | loop | Vault flags are heuristic |
| SF55 | V03: 1 (123 Hugo of Santalla; Doreal) | same | orphaned | loop |  |
| SF56 | V04 Shroud: 1 (124 Charny, Pia, Pray Codex) | same | orphaned | loop |  |
| SF57 | V05 Holy Lance: 1 (125 Bayezid II gift; Ravenscroft) | same | orphaned | loop |  |
| SF58 | V06: 1 (126 Baldwin II; Sainte-Chapelle) | same | orphaned | loop |  |
| SF59 | V07: 1 (127 Axum church; Kiriath-Jearim) | same | orphaned | loop |  |
| SF60 | V08: 1 (128 Thunder, Perfect Mind) | same | orphaned | loop |  |
| SF61 | V13: 1 (129 Cipac, Lasso de la Vega, Valeriano) | same | orphaned | loop |  |
| SF62 | V14 Holy Grail: 1 (130 Sacro Catino, Urraca chalice, de Boron, Priory of Sion) | same | orphaned | loop |  |
| SF63 | V15: 1 (131 Judas Cyriacus) | same | orphaned | loop |  |
| SF64 | V24: 1 (132 Arca Santa; Cámara Santa) | same | orphaned | loop |  |
| SF65 | V26 Black Stone: 1 (133 Qarmatians, sack of Mecca) | same | orphaned | loop | living sacred object |
| SF66 | V27 Sacred Tooth Relic: 1 (134 1998 attack; Perahera) | same | orphaned | loop | living sacred object |
| SF67 | V28: 1 (135 Codex Parisino-petropolitanus) | same | orphaned | loop |  |
| SF68 | V33: 1 (136 Dhir Mal) | same | orphaned | loop |  |
| SF69 | V34: 1 (137 Maspero; pyramid sources) | same | orphaned | loop |  |
| SF70 | V37: 1 (138 Cernunnos) | same | orphaned | loop |  |
| SF71 | V53 Rosetta Stone: 1 (139 Lettre à M. Dacier; Philae obelisk) | same | orphaned | loop |  |
| SF72 | V55: 1 (140 Yinxu) | same | orphaned | loop |  |
| SF73 | V56: 1 (141 Pernier) | same | orphaned | loop |  |
| SF74 | V57: 1 (142 Abgar V; acheiropoieta) | same | orphaned | loop |  |
| SF75 | V58 Lion Man: 1 (143 Löwenmensch overview) | same | orphaned | loop |  |
| SF76 | V61: 1 (144 Motoori Norinaga) | same | orphaned | loop |  |
| SF77 | V63: 1 (145 Paryushana) | same | orphaned | loop |  |
| SF78 | V65: 1 (146 Staff God) | same | orphaned | loop |  |
| SF79 | V66: 1 (147 Kebra Nagast, Mary of Zion, tabot) | same | orphaned | loop | living tradition |
| SF80 | V71: 1 (148 stećak; Radimlja) | same | orphaned | loop |  |
| SF81 | V73: 1 (149 Stele of Ankh-ef-en-Khonsu) | same | orphaned | loop |  |
| SF82 | V75: 1 (150 Anthon Transcript) | same | orphaned | loop |  |
| SF83 | V77: 1 (151 poto mitan) | same | orphaned | loop | living tradition |
| SF84 | V78: 1 (152 Scheuberin; Sprenger) | same | orphaned | loop |  |
| SF85 | V82: 1 (153 Bardo Thodol; Karma Lingpa) | same | orphaned | loop |  |
| SF86 | V84: 1 (154 Chi Rho) | same | orphaned | loop |  |
| SF87 | V87: 1 (155 Hitfun) | same | orphaned | loop | living tradition |
| SF88 | V88: 1 (156 Vézelay) | same | orphaned | loop |  |
| SF89 | V90 Ark Tablet: 1 (157 "a third") | strip-11 review F1, 11-15 | needs-Carter → D4 | Carter (together with 121) | still on main in vault/v90 and docs/vault/ark-tablet.html |
| SF90 | Pilgrimage Chichen Itza: 4 (158 pyramid inside, 159 cenote/sacbe sizes, 160 Tzompantli/Caracol, 166 Kukulkan sizes) | run-2316-…-12; strip-12 review F1, 11-15 | orphaned | loop | 159 rests on dims.js comments only |
| SF91 | Pilgrimage Delphi: 3 (161 6×15 columns, 162 stadium figures, 163 omphalos mesh/copy) | run-2316-…-12 | orphaned | loop |  |
| SF92 | Pilgrimage Newgrange: 1 (164 panels resting on Wikipedia + one other source) | same | orphaned | loop |  |
| SF93 | Museum English panel: 2 (165 v43/v46/v73 quoted translations, 167 v05 silver sleeve line) | run-2316-…-12; strip-12 review F2 | orphaned | loop |  |

---

## Ledger totals (counted by script from this file)

- **Work rows: 121** = done 5 + open 80 (orphaned 67, in progress 0, built-awaiting-gates 0, unclear 13) + held 36 (held-by-gate 21, needs-Carter 10, parked 5).
- By band: P0 2; P1 17; P2 16; P3 28; P4 27; P5 25; LAST 1; MP 1; Done 4.
- **Source-flag register: 93 page rows, 177 open flags** (2 pages wait on D4, the rest are loop work under B020).
- Every item row in parts 01–10 maps to one row above or to the desk (checked by an independent review; the one gap it found, merge-on-green, is now B122), merged where they repeat; the 12 "done" rows of part 10 are B121; the 10 "Done VR fixes" of part 09 were done before the census and are not re-listed.
- From now on STATUS reports this count going down only by work done or by Carter's ruling.
