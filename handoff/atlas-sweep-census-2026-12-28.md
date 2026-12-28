# atlas sweep census (2026-12-28): the 98 files in `handoff/atlas-sweep-2026-12-27/`

**Why:** LOOP.md step 4, "Every MetaMuse/atlas note counts" (Carter 2026-12-27, `decisions-2026-12-27-carter-metamuse-notes-count-shop-storefront.md`). STATUS Next 0mq (2) asked for this census of atlas's `b13332ff`.
**Format:** follows `handoff/metamuse-census-2026-12-27.md`.
**Method:** every SPEC, note, brief and goal doc read. Research scripts, previews and game benches are grouped. Each file was checked by checksum against the rest of the `staging/ready-line` tree, and each claim against `origin/main` (full history fetched), `handoff/replies/BACKLOG.md` (the census to 11-29), STATUS, and `handoff/decisions-*.md`. No KEY.md was opened. Nothing in the repo was changed.

## Summary

**43 census lines covering the 98 files:**

| Status | Lines |
|---|---|
| Done or record (pointer given) | 12 |
| Already held elsewhere in the repo | 5 |
| Superseded | 8 |
| Parked | 5 |
| **OPEN, fold into Next** (already commissioned) | **9** |
| **OPEN, to Carter** | **4**, plus the Muse brief, counted under superseded but also Q3 (4 questions in all) |

**Three corrections to atlas's COVER-NOTE:**
1. It says "Personal material: none was found inside the swept lanes." That is wrong. `goals-games/muse-build-program-handoff.md` (lines 95–97) names a private person and a private property-claim matter. The file is on the staging branch only and is not on the live site, but the repository is public, so it can be read by anyone online.
2. It says the game benches are "not already held". In fact 8 of the 17 bench files are byte-identical to copies already in `handoff/exhibits/wave3/`, and mancala is also in `handoff/pack-six/`. The other 9 are *newer* copies, and they matter:
   - Liubo and Makruk here are the 11-06 repaired builds. The `wave3/` copies still carry the crash; Makruk's line 510 still has the stray `66` argument.
   - `bagh-chal-v2.html` here has the Wikipedia citation removed. The copy in `handoff/previews/bagh-chal/` still cites Wikipedia.
3. It says the SPECs "duplicate `handoff/prep-2026-10-28/`". True for 9 of 11. `loop-speed-order/SPEC.md` is instead identical to `handoff/loop-speed-order-2026-10-31.md`. PREP-INDEX is a newer copy: it adds the staging stamp and item 12.

### For Carter, one batch (phone-sized)

> **atlas's sweep: 4 calls**
> 1. **The first ten armory exhibits** (Royal Game of Ur, Senet, Antikythera, Astrolabe and six more). On Oct 25 you said "10s a good place to start". Did that cover building all ten, or does each game still need its own yes? The loop's notes currently treat each game as its own yes.
>    (a) your Oct 25 yes covers the ten; each still comes back to you before it goes live (recommended).
>    (b) ask me one by one.
> 2. **The 16 board games** (Go, Mancala, Nine Men's Morris, Pachisi, Yut and others). They are all on GitHub now, but none has its fact sheet yet, and atlas's own note says no work starts without one.
>    (a) wait for atlas's fact sheets, then you pick which games go first (recommended).
>    (b) start now, one game at a time.
>    (c) hold them all.
> 3. **A private note got onto GitHub.** One of atlas's old briefings names a person and a private money matter. It is not on the website, but the project's GitHub is public, so anyone online can read it.
>    (a) take that part out and remove it from the file history; that is a delete, so it needs your yes (recommended).
>    (b) leave it.
> 4. **Hidden eggs in every chapter.** On Dec 6 you dropped this idea. The loop thought nothing had been done on it since October, but atlas had designed all 84 eggs and you had said the feather egg could go first (Oct 30).
>    (a) keep it dropped; the plan stays on file (recommended).
>    (b) reopen it, feather first.

### Fold into Next (already commissioned; suggested order, slotted into STATUS 0mq)
Carter's relic fill → shop → app order is not changed by any of these.
1. **Small fixes to the chapter text: ch08 omphalos maxims, ch29 equinox intent, ch42 contested backfill** (value 1: wording on the live site). These are honesty fixes and pre-approved to build. One PR, merged per item. Slot it after the #303 delta review.
2. **Arcade playability floor**, in parts (value 3). Commissioned: `decisions-2026-10-17-priority-by-value.md` item 3, BACKLOG B061. Chess first: undo, plus a difficulty setting (its search depth is still fixed at 3, `docs/assets/games/chess.js` line 289).
3. **Errata page in the Vault** (value 1/6). Carter ruled it in on 10-17 (evening batch §3, B026). It is a new page, so the merge needs his yes.
4. **Treaty of Kadesh Vault home.** Staging build authorized by `handoff/build-treaty-of-kadesh-2026-12-25.md` (B075). It goes in the relic-fill queue after Codex Gigas and the Dead Sea Scrolls. The merge needs his yes.
5. **Live links to the real relics** (B078; Carter's 10-25 yes, all three kinds). Add them alongside each relic-fill viewer as it lands. Going live needs his yes.
6. **Crown of the Kandake and Etruscan mirror** (build program 10-16 #2–3, B074). The finished previews are in `handoff/previews/`. Do them after the exact-home relic fill.
7. **Capture standard** (Carter's-phone rig: 3.69 device pixel ratio, ×0.65 darkness grade, 1.5× and 2× crops, texture check). This is method, not a build. Use it in the relic-fill Pass 1 phone checks from the next viewer on.
8. **Keeper pass 2 and the Keeper entering the museum** (B082/B083; order `order-2026-11-01-keeper-bench-v2.md`). Low; not in Next today.
9. **The six walk-throughs from the previews sweep** (Mithraeum, Fire Temple, Langar, Cave wall, Sort the Seals, Awithlaknannai; build program 10-16, B071). These are gated: behind armory batch 1, and three need a sensitivity review first. Lowest.

---

## Lines, by folder

### Top level
| File | Asks | Status |
|---|---|---|
| `COVER-NOTE.md` | Record of the sweep. Only ask: the blocked binaries (`blackstone-real.glb`, the Aztec screenshot, the exhibits zip, the capture-standard PNGs) | **Done/record.** The binaries are already tracked in STATUS's relic-fill line. Three corrections above. |

### `claude-handoff-prep/` (42 files)
| Item (files) | Asks | Status |
|---|---|---|
| `PREP-INDEX.md` | Index of prep items 1–12 | **Held:** a newer copy of `handoff/prep-2026-10-28/PREP-INDEX.md` (adds the staging stamp and item 12). Each item has its own line below. |
| `tap-targets-part2/` (SPEC + excavation.js, games.css, ziggurat.js) | Ziggurat pad keys ≥44 px; Excavation cells without overlap, with zoom | **Done:** `62a2124a` (Ziggurat) and `662bf974` (Excavation) on main. Research files are old snapshots; excavation.js equals live `docs/assets/games/excavation.js`. |
| `treaty-kadesh-placement/` (SPEC + 8 research) | Register the Treaty in the museum with an honest label | **OPEN → fold into Next (4).** Build yes: `build-treaty-of-kadesh-2026-12-25.md` (Vault home, staging only) and build program 10-16 #1. That 12-25 note supersedes the spec's museum-only placement. Not on main (only a mention in ch57). Research: treaty-preview.html = `handoff/previews/treaty-of-kadesh.html`; inspect/relics/reliquary.js = live `docs/museum/` copies; app.js, manifest.json and vault-data.js are older snapshots. The build of record is `handoff/relic-fill/treaty-of-kadesh/`. |
| `errata-page/SPEC.md` | Corrections page in the Vault, seeded with 7 corrections | **OPEN → fold into Next (3).** Carter ruled it in (`decisions-2026-10-17-evening-batch.md` §3, B026). No "errata" anywhere in `docs/` on main. |
| `spirit-board-rename/` (SPEC + ouija-board-preview.html) | Retitle and rename the preview | **Done:** `33d06703` (B017). The research copy is superseded by `handoff/previews/spirit-board.html`. Housekeeping: the copy still has `<title>Ouija Board</title>` (staging only, not deployed). |
| `playability-floor/` (SPEC + 14 game scripts) | Opening screen that teaches, difficulty choices, undo, a cold-start check on all 12 games | **OPEN → fold into Next (2).** Commissioned (priority-by-value item 3, B061). Chess still has no undo and a fixed depth of 3. Research: catalog, excavation, reliquary and seeker.js equal live; the rest are older snapshots (reference only). |
| `small-defects-part2/SPEC.md` | ch08, ch29, ch42 fixes; Debate Hall preview safety; review debts #43, #66; banner check | **Partly done:** Debate Hall safety done 12-20 (B018); #66 reviewed and merged via #94; banners superseded by the no-labels rule (`53a5b712`, B127). **OPEN → fold into Next (1):** ch08, ch29, ch42 (only the Wikipedia strip and heading commits have touched them since 10-28). #43 review debt: unclear (merged 10-11 as `96c75a38`; no separate review found). |
| `small-defects-part2/research/` (STATUS.md, audit-fixes-2026-10-25.md, feel.js) | Context | **Done/reference:** audit-fixes = `handoff/audit-fixes-2026-10-25.md`, built (`0959caf8`, `9f852067`, `c290cb6c`, `f1c3c2af`). STATUS.md is the loop's 10-26 STATUS; feel.js is an old snapshot. |
| `relic-links/` (SPEC, REGISTER, research/batch-01-manifest.md) | Up to 3 outside links per relic (scan, museum page, live camera) | **OPEN → fold into Next (5).** Carter's yes: `decisions-2026-10-25-armory-intake-and-relic-links.md` §1 (B078). `docs/museum/scans.js` still has 11 entries; there are no museum-page links. The manifest = `handoff/armory/batch-01/batch-01-manifest.md`. |
| `relics-2-to-4/SPEC.md` | Kandake → ch68, Etruscan mirror → ch77, Crown of Thorns upgrade | **Crown of Thorns: in progress, PR #303** (STATUS). **Kandake and mirror: OPEN → fold into Next (6).** Build program 10-16 #2–3; previews `handoff/previews/crown-of-kandake.html` and `etruscan-mirror.html`. B074's owner question (loop or atlas) is still open; the finished previews make it intake work. |
| `previews-sweep/SPEC.md` | 7 pieces, one per run, the three sensitive ones first | **OPEN, gated → fold into Next (9).** Six are in the approved build program (10-16, B071), behind armory batch 1, and Fire Temple, Langar and Awithlaknannai need a sensitivity review first. Bagh Chal is a wave-3 game: it goes with Carter question 2. |
| `batch1-proof-pack/PROOF-PACK.md` | Evidence for the armory batch 1 merge gate | **Held** (= prep copy). Batch 1 (B077) is still not on main; the register-current builds are in `handoff/relic-fill/`. **To Carter (Q1):** the 10-25 intake yes and STATUS 0mp's "game boards need their own yes" disagree. |
| `armory-batch-2/BATCH-2-MANIFEST.md` | Next 10 builds (ids 21–30) | **Parked** by its own send rule (ships only after batch 1); B071. |
| `loop-speed-order/SPEC.md` | Bundles, lanes, merge yes by class | **Done:** = `handoff/loop-speed-order-2026-10-31.md`; class yes in LOOP.md (`8004864b`, `decisions-2026-11-01-carter-b-a-a.md`). |

### `staging-push/` (6 files)
| File | Asks | Status |
|---|---|---|
| `README.md`, `PLAIN-WORDS-WHATS-IN-THE-PUSH.md`, `REPO-PUSH-LIST.md` | The 10-16 push of 10 payloads | **Done:** every payload is held: `handoff/claude-ready-line.md`, `handoff/audits/advisory-brief-2026-10-15/16.md`, `handoff/previews/witch-s-grimoire.html`, the Spirit Board, `handoff/multilingual-plan-for-claude.md` (parked), `handoff/nine-hundred-theses/` (3), `handoff/defects/hallway-hiss-babble.md`, `handoff/fix-package/` (3), `handoff/build-program/build-program-approved.md`. |
| `armory-batch-01-push.muse-github-snapshot-sync.json` | Push record | **Done:** all 12 paths exist under `handoff/armory/batch-01/`. |
| `claude-tomorrow-sequence.md` | Finish, audit, fold, improve | **Done:** = `handoff/pickup-order.md`; audit and fold `d13233cf`. |
| `hit-feel-ice-set.md` | 8-beat ice-attack library | **Parked (reference):** the note itself says "NOT assigned to any specific game" (Carter's correction, 10-20). No build ask. |

### `staging-push-saturday/` (5 files)
| File | Asks | Status |
|---|---|---|
| `ready-line.md` | v1 work queue (10-16) | **Superseded** by `handoff/claude-ready-line.md` (v2, 10-17), then `handoff/audits/folded-worklist-2026-10-17.md` and BACKLOG. |
| `hallway-hiss-babble.md` | Remove the hallway hiss | **Done:** = `handoff/defects/hallway-hiss-babble.md`; built `ce31f9fb`. |
| `capture-standard-carter-phone.md` | Phone-grade capture rig for gate reads | **OPEN → fold into Next (7)** as method. New to the repo; the loop's tools capture at device pixel ratio 1–2 (`tools/founder-shots.js`, `fps-games.js`, `museum-baseline.js`). Its 2 example PNGs are blocked atlas-side (cover note). |
| `keeper-archivist-SCOPE.md` | Keeper Saturday scope | **Held:** = `handoff/keeper/bundle-18/SCOPE.md`. Pass 1 is on main (`162f1d2c`). Pass 2 and museum entry (B082/B083, order 11-01) **→ fold into Next (8).** |
| `graphify-wiring-2026-10-26.md` | Graph refresh in LOOP.md + workflow | **Done:** `2a5a89a2` (LOOP.md "Graph refresh"); `.github/workflows/graphify.yml` on main; the session script is in use. |

### `goals-games/` (40 files)
| Item | Asks | Status |
|---|---|---|
| `muse-build-program-handoff.md` | Muse's 10-12 setup brief | **Superseded** (Spirit Board renamed, B017; Divine Casualties parked, STATUS). **To Carter (Q3):** lines 95–97 hold personal material. |
| `claude-terminal-paste-01-ur.md` | Ur exhibit with P0 fixes (rosette squares, undo deadlock) | **To Carter (Q1)** with armory batch 1 (B068/B077; the Ur v2 bundle is atlas-side, `bundle-2026-12-14-royal-game-of-ur.md`). The P0 checks carry into any Ur build. |
| `broken-games-repair-note-2026-11-04.md` | Liubo and Makruk repairs | **Held (record):** repaired atlas-side 11-06; the sweep copies are the fixed ones (see corrections). A real browser play-test is still owed. Goes with Q2. |
| `games-calls-desk-2026-11-22.md` | Four games calls | **Done:** all ruled (`decisions-2026-11-22-games-call-1…4`); call 4 built `4162a8b7`; call 3 #194. |
| `gameplay-study-loop.md` | Play, study, score, fix loop for the GBA Divine Casualties / Tomb Robber | **Parked:** an atlas-side system (atlas coordinates, files in atlas's workspace); the Divine Casualties rebuild is parked (STATUS). |
| `ship-review-2026-10-13-manifest.md` | Four 10-13 calls | **Done/record:** Urantia → ch84 (`2e221df0`); wave 3 staged (`371f9878` and others); the Arcade vision is BACKLOG B069. |
| `games-handoff-brief/` (brief + `.src/url_baseline.json`) | Games brief | **Held:** = `handoff/games-handoff-brief.md`; the json is an empty helper. |
| `atlas-audit/atlas-audit.md`, `atlas-audit-compact.md` | atlas audit | **Held:** = `handoff/audits/atlas-audit.md` and `handoff/integration/atlas-audit-compact.md`. |
| `atlas-audit/comprehensive-audit-2026-10-12.md` | 10-12 audit and next actions | **Superseded** by the 10-15/16 advisory briefs and the BACKLOG census; its exhibit actions live in B068/B077. |
| `claude-integration/` × 6 identical (artifact-catalog-tree, atlas-audit-compact, library-rescue-lifecycle, museum-wing-design, teardown-status, vault-manuscripts-batch) + `program-ledger.md` | Integration docs | **Held** in `handoff/integration/`. program-ledger is an older copy (the repo copy updates the domain line). |
| `claude-integration/zodiac-glyphs.md` | Glyph set | **Superseded** by `handoff/integration/zodiac-glyphs.md` (the 12-20 `dispose()` fix, B029). The 12-glyph source audit is still open in B029. |
| `claude-integration/museum-expansion-manifest.md` | 8 expansion wings | **Superseded** by museum-wing-design.md (it says so itself). |
| `claude-integration/vault-diff.py`, `vault-live-88-index.json` | Find the 5 Vault entries missing from the repo (88 vs 83) | **Superseded:** main has 90 `vault/*.md`. |
| Game benches (16 files): alquerque, bagh-chal v1 + v2, chaturanga, fanorona, game-of-the-goose, go, konane, liubo, makruk, mancala, nine-mens-morris, pachisi, patolli, rithmomachia (+ NOTE.md), yut | New board games | **To Carter (Q2).** Not on the live site. Family record `handoff/build-16-game-family-2026-12-25.md`; BACKLOG B069 (unclear). No decisions file gives a build yes; the crossing rule says no work without a Fact Packet (owed by atlas); merges per family on Carter's yes. Game of the Goose is not on the 16-game list. The 8 identical files are already held in `wave3/`. The newer copies (liubo, makruk, bagh-chal v2) should be the versions of record. |
| `gematria/gematria-calculator.html` | v1 text calculator | **Parked:** Carter parked v1 (ship review 10-13); gematria v4 in `handoff/armory/batch-01/builds/` governs. |

### `goals-other/` (4 files)
| File | Asks | Status |
|---|---|---|
| `craft-council/museum-interaction-api-engine-proposal-2026-10-23.md` | Stream engine | **Superseded** by `decisions-2026-10-26-stream-engine.md` (paper only; the CUT list is parked in STATUS). |
| `chapter-easter-eggs/easter-egg-belt-2026-10-30.md` | 84 chapter eggs, the Feather first | **To Carter (Q4).** Dropped 12-06 (`decisions-2026-12-06-carter-d14-as-recommended.md` item 11, B073) on the belief that there had been "no record since"; this belt (and Carter's 10-30 "ok to start there") shows otherwise. |
| `divine-archives-curriculum/curriculum-design-2026-12-02.md` | An 8-stage curriculum | **Parked:** design only; production held by Carter's order of 12-02 (stated in the file). A new feature, needing his yes when he opens it. |
| `divine-archives-agent-systems/ready-line.md` | v1 queue | **Superseded:** identical to `staging-push-saturday/ready-line.md` (see above). |

## Not done by this census
- No STATUS line was written; the next loop run folds the items above.
- graphify was not queried: this is a docs census, and the map covers code only (CLAUDE.md).
