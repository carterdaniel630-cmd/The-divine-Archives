# Census slice 9: source flags and VR fix list

Read-only. Counted against `origin/main` = `fd9e6a0a` (fetched 2026-11-29). Skipped KEY.md (never opened).
Note: every VR walk note and the source-flag reports live in `handoff/` on `staging/ready-line` only. `main`'s `handoff/` stops in October,
so the notes were read from the branch and "done" was checked against `git log origin/main`.

## Source-flag method

**What the old "151 of 167" meant.** It is the **numbered sole-source flag register** from Carter's Wikipedia strip
(`order-2026-11-11-wikipedia-strip.md` item 5). When a Wikipedia entry was the only source for a claim on a page, the strip run listed the
page and the claim for re-sourcing. The numbers 1–167 come from the strip reports in `handoff/replies/` plus the independent reviews:
- 1–11: era 04, `2026-11-15-run-1610-wikipedia-strip-04.md`. Flag 12 (ch13 Lemuria beans) was added by note N1 in the #151 review (STATUS line 3).
- 13–30: `run-1633-…-05`. 31–61: `run-1638-…-06`. 62–78: `run-1727-…-07`. 79–95: `run-1732-…-08`. 96–115: `run-1750-…-09`. 116–120: `run-1837-…-10`.
- 121: ch01 "some accounts say a third" (`wikipedia-strip-10-independent-review.md` F1).
- 122–156: Vault. The build report numbered them 121–155; the #158/#159 review renumbered them N+1 (`wikipedia-strip-11-independent-review.md` F1).
- 157: V90 "a third" (same review). 158–165: Pilgrimage sites and the museum English panel (`run-2316-…-12`). 166–167: from `wikipedia-strip-12-independent-review.md` F1 and F2.

**Closed flags (on main).** A flag counts as closed only when a re-sourcing commit that names it is in `git log origin/main`. Found with
`git log origin/main -i --grep="resourc\|re-sourc\|flag"`, then checked against
`git log origin/main --since=2026-11-15 -- sources/ eras/ themes/ vault/`. That gives 16 closed:
- 76: ch72, `361b4d6b` (#171)
- 86: ch32, `b116a76f` (#179)
- 89: ch33, `8daca837` (#180)
- 98 and 100: ch37, `67d99dd2` (#172)
- 101–105: ch38, `5083863e` (#177)
- 106–109: ch39, `b689f0fc` (#167)
- 110–111: ch40, `7396a6db` (#168)

Nothing has been re-sourced since 2026-11-17. **Register: 167 − 16 = 151 still open.** The old count is still right as a number, but it is incomplete.

**What the old count missed: 26 more flags.** Strip parts 1 and 2 numbered their own flags 1–16 (eras 01–02, `run-0805-wikipedia-strip-01-02.md`)
and 1–10 (era 03, `run-1242-wikipedia-strip-03.md`). Part 3 then started the running register again at 1. So these 26 flags were never in
1–167. STATUS mentions them only once, in the 11-15 Needs-Carter line (L924). None has been re-sourced on main. In the rows below they are
tagged **P1-n** and **P2-n**.

**TRUE CURRENT sole-source count = 151 + 26 = 177 open flags, across 93 pages** (93 kind-A rows below).

Re-sourced flags that still log a gap ("Gap", "not found", "could not" lines after the re-sourcing heading in the source log) are not
counted as open. There are 13 such lines: ch32 1, ch33 2, ch37 3, ch38 1, ch39 2, ch40 3, ch72 1.

**Other kinds, counted separately and NOT in the 177:**
- **Kind B, could-not-open / search-only disclosures** in the source logs. 209 matching lines across 146 of the 193 files in
  `sources/`. Pattern: `git grep -c -i -E 'could not (be )?open|could not be opened|not opened|search[- ]results? only|search-only|only (via|through|from) (the )?search|confirmed (only )?(via|through|from) search|fetch (was )?refused|refused \(|unverified|not verified|to re-read|reviewer (should )?re-read|re-read' origin/main -- sources/`.
  Most are boilerplate such as "the drafting environment could not open the holding institutions' sites" or "confirmed via search
  results". They are re-read-at-review notes, not claims left without a source. No record shows them closed. Counted by line, so the
  number is approximate. Highest counts: ch01 7, Göbekli Tepe 5, V53, Delphi, Chichen Itza, museum-fauna-pilot and ch70 4 each.
  Per-file counts are in `scratchpad/census/sf_counts.txt`.
- **Kind C, Wikipedia share above 20%.** `node tools/review-checks.js` run on a `git archive origin/main` snapshot gives
  `wikipedia-share WARN: 113 of 193 source log(s) over 20% Wikipedia`. The strip removed Wikipedia from the page source lists, not from
  the logs, so this is log-only. The live pages show 0 Wikipedia links (strip crawl evidence). The same run: 9 pass, 0 fail, 2 warn;
  the other warning is pending-diff, skipped because the snapshot has no base ref.
- "Thinner, but still sourced" items in the strip reports are not counted.

**To reproduce:** take the strip reports above; add 121, 157, 166, 167 and N1 = 12; take away every flag number named in a re-sourcing
commit on main (`git log origin/main -i --grep="flag"`); add the P1/P2 lists.

## Done VR fixes
- Eye height too low standing (Carter's 11-15 walk note): #166 `902e96dc` (standing or seated, eye height).
- VR works on the Quest 2; the "no VR button" Needs-Carter #3: G1 #161 `d9dc9c8f` and G2 #163 `fdf3451e`. Confirmed by Carter's walk (`note-2026-11-15-vr-quest2-walk.md`).
- Relics not clickable (field report 11-16 #5): #188 `1fef4276` (tap a relic to read its label). Carter confirmed it working on 11-22.
- Birds flying below the glass (11-16 #3): #174 `aadc971c` (birds now fly over the raised ground). Not reported again on 11-22.
- More creatures (11-15 note): #174 `aadc971c`.
- Creatures react to you (11-15 note): #170 `fbc0d6f4`. Carter confirmed reactive on 11-22.
- Day and weather (11-15 note): #178 `dc1f1f75`. Later steps are open (see Items).
- G3 frame budget (11-15 note, still open then): #181 `66d6969b`, plus the overlay #189 `ee7ffc76`/`f206d61a`.
- G4 curtain for Egypt: done (cancelled by `decisions-2026-11-16-carter-egypt-vr-open.md`, "Keep Egypt open").
- Portal *culling*, a performance item: #187 `758056a4`. This does NOT fix portal travel; the 11-22 fix order says so.

## Items
| What (plain words) | Source (path, date) | State | Gate or owner | Band | Notes/evidence |
|---|---|---|---|---|---|
| **SOURCE FLAGS: kind A = claim left with no source after the Wikipedia strip** | | | | | |
| ch41 The Paleolithic: 5 flags (P1-1..5: Lion Man, Venus figurines, Blombos ochre, Neanderthal burial, Skhul) | run-0805-wikipedia-strip-01-02.md, 11-15 | orphaned | loop (re-sourcing, one chapter per PR) | P2 | off the 1–167 register |
| ch42 The Neolithic: 1 (P1-6 megalith alignments, Stonehenge, Malta) | same | orphaned | loop | P2 | off register |
| ch61 Aboriginal Dreaming: 1 (P1-7 songlines) | same | orphaned | loop | P2 | off register |
| ch75 Siberian & Arctic Shamanism: 2 (P1-8 1728 fire, P1-9 Arjeplog trial 1687) | same | orphaned | loop | P2 | off register |
| ch02 Egypt: 1 (P1-10 Letters to the Dead) | same | orphaned | loop | P2 | off register |
| ch03 Mesopotamia: 4 (P1-11..14 Descent of Inanna, Hammurabi debate, divine numbers, Nisaba/Nabu) | same | orphaned | loop | P2 | off register |
| ch04 Indus Valley: 1 (P1-15 Srinivasan/Atre critiques) | same | orphaned | loop | P2 | off register |
| ch05 Early Vedic: 1 (P1-16 soma/haoma plant debate) | same | orphaned | loop | P2 | off register |
| ch06 Zoroaster: 1 (P2-1 Faravahar meaning) | run-1242-wikipedia-strip-03.md, 11-15 | orphaned | loop | P2 | off register |
| ch07 Pre-exilic Israel: 3 (P2-2..4 Kenite hypothesis, Khirbet el-Qom, Tel Dan/Ketef Hinnom) | same | orphaned | loop | P2 | sensitive chapter; off register |
| ch08 Early Greece: 3 (P2-5..7 Eleusis, curse tablets, Greek alphabet/vowels) | same | orphaned | loop | P2 | off register |
| ch09 Early China: 2 (P2-8 taotie, P2-9 Shang/Zhou human sacrifice) | same | orphaned | loop | P2 | off register |
| ch58 Canaanite & Phoenician: 1 (P2-10 Canaanite roots of biblical imagery) | same | orphaned | loop | P2 | off register |
| ch10 Second Temple Judaism: 1 (flag 1 personified Wisdom) | run-1610-wikipedia-strip-04.md, 11-15 | orphaned | loop | P2 | |
| ch11 Buddhism: 1 (2 Dharmachakra, aniconism, stupa, Gandhara) | same | orphaned | loop | P2 | |
| ch13 Rome: 3 (3 Bacchanalia, 4 imperial cult, 12 Lemuria beans) | same + #151 review N1 | orphaned | loop | P2 | |
| ch14 Celtic & Germanic: 4 (5 war-sanctuaries, 6 Nerthus/groves, 7 seeresses, 8 Coligny calendar) | same | orphaned | loop | P2 | |
| ch15 Classical Greece: 1 (9 unmoved mover) | same | orphaned | loop | P2 | |
| ch52 Jainism: 2 (10 sallekhana, 11 Mahavira/Tirthankaras) | same | orphaned | loop | P2 | |
| ch16 Early Christianity: 2 (13 Junia/Phoebe, 14 ichthys) | run-1633-…-05, 11-15 | orphaned | loop | P2 | |
| ch17 Gnosticism: 4 (15 Nag Hammadi find, 16 Gospel of Philip, 17 Emerald Tablet, 18 Abraxas/365) | same | orphaned | loop | P2 | |
| ch18 Roman Mystery Cults: 4 (19 Mithraism evidence, 20 Isis, 21 dying-and-rising god, 22 Julian/Theodosian laws) | same | orphaned | loop | P2 | 21 is contested; priority |
| ch19 Rabbinic Judaism: 3 (23 Oral Torah/Judah ha-Nasi, 24 Beth Alpha/Dura, 25 Sefer Yetzirah/Merkabah) | same | orphaned | loop | P2 | |
| ch20 Mahayana: 2 (26 Indra's Net, 27 cult of the book) | same | orphaned | loop | P2 | |
| ch55 Manichaeism: 2 (28 Mani's scriptures/Āržang, 29 Cologne Mani-Codex) | same | orphaned | loop | P2 | |
| ch70 Pre-Islamic Arabia: 1 (30 "moon-god" polemic) | same | orphaned | loop | P2 | religiously sensitive |
| ch21 Islam: 6 (31–36 Uthmanic codex, Isra/Mi'raj, kalam, Occultation, Aisha/Camel, Kharijites) | run-1638-…-06, 11-15 | orphaned | loop | P2 | 31 sensitive |
| ch22 Patristic Christianity: 7 (37–43 Chalcedon, Apostolic Fathers, Marcion/canon, Origen, Desert Fathers, Great Persecution, Chi-Rho) | same | orphaned | loop | P2 | |
| ch23 Norse Paganism: 5 (44–48 Prose Edda, Yggdrasil/Ragnarök, runic magic, Gotland stones, Iceland's conversion) | same | orphaned | loop | P2 | |
| ch24 Tantra: 7 (49–55 incl. 52 pañcamakāra, contested) | same | orphaned | loop | P2 | queued next in STATUS L615; ch24 has only 3 source items |
| ch25 Shinto: 4 (56–59 creation myth, honji suijaku, regalia, Kuroda debate) | same | orphaned | loop | P2 | 58 sacred objects; 59 contested, priority |
| ch53 Tibetan & Vajrayana: 1 (60 Padmasambhava/Samye) | same | orphaned | loop | P2 | |
| ch54 Zen & Pure Land: 1 (61 Senchakushū) | same | orphaned | loop | P2 | |
| ch26 Kabbalah: 6 (62–67 Sefer Yetzirah paths, Tree/sefirot, PaRDeS, notarikon/temurah, Christian Kabbalah, Hasidei Ashkenaz/golem) | run-1727-…-07, 11-15 | orphaned | loop | P2 | |
| ch27 Sufism: 5 (68–72 incl. 72 anti-Sufism) | same | orphaned | loop | P2 | 72 sensitive |
| ch28 Scholasticism: 1 (73 Five Ways, double truth, Llull) | same | orphaned | loop | P2 | |
| ch29 The Maya: 1 (74 Landa 1562) | same | orphaned | loop | P2 | |
| ch30 Bhakti: 1 (75 Alvars/Nayanars, Chaitanya) | same | orphaned | loop | P2 | |
| ch43 The Aztec: 1 (77 Tenochtitlan founding) | same | orphaned | loop | P2 | |
| ch44 The Inca: 1 (78 pachas, huacas, Taki Onqoy) | same | orphaned | loop | P2 | |
| ch31 Reformation: 3 (79 Marburg, 80 Beeldenstorm, 81 Hus) | run-1732-…-08, 11-15 | orphaned | loop | P2 | |
| ch32 Witch Trials: 4 (82 Malleus, 83 Bamberg/Junius, 84 North Berwick, 85 benandanti) | same | orphaned | loop | P2 | 86 closed (#179); 82 contested; queued in STATUS L615 |
| ch33 African Traditional Religion: 5 (87 Ife, 88 Kongo/nkisi, 90 Nuer, 91 ATR category, 92 Ifá/Adinkra/Nsibidi) | same | orphaned | loop | P2 | 89 closed (#180); 88 sacred objects |
| ch34 Sikhism: 2 (93 Guru Granth Sahib, 94 Waheguru/hukam) | same | orphaned | loop | P2 | scripture; with care |
| ch63 Oceania: 1 (95 Tangaroa/Kanaloa) | same | orphaned | loop | P2 | |
| ch36 Spiritualism: 2 (96 Piper/white crow, 97 Kardec/Spiritism) | run-1750-…-09, 11-15 | orphaned | loop | P2 | queued in STATUS L615 |
| ch37 Theosophy: 1 (99 Golden Dawn) | same | orphaned | loop | P2 | 98/100 closed (#172); STATUS L615 names 99 |
| ch40 African Diaspora: 4 (112 Santería, 113 Lukumi v. Hialeah, 114 Candomblé/Umbanda/Palo, 115 voodoo-doll stereotype) | same | orphaned | loop | P2 | 110/111 closed (#168); living tradition |
| ch47 Journeys to the Underworld: 1 (116 Inanna/Ishtar descent) | run-1837-…-10, 11-15 | orphaned | loop | P2 | |
| ch49 Sacred Kingship: 1 (117 Sapa Inca) | same | orphaned | loop | P2 | |
| ch50 The End of Days: 2 (118 Zoroastrian eschatology, 119 Islamic eschatology) | same | orphaned | loop | P2 | 118 priority |
| ch51 Sacrifice & Scapegoat: 1 (120 pharmakos) | same | orphaned | loop | P2 | |
| ch01 The Flood: 1 (121 "some accounts say a third") | strip-10 review F1, 11-15 | needs-Carter's-verdict | Carter: find a source or soften the wording (STATUS L663–664) | P2 | still on main in content/chapters.js |
| V02/V48 Qumran: 1 (122 Cave 1 manuscript list) | run-2247-…-11-vault + strip-11 review (renumbered N+1) | orphaned | loop | P2 | Vault flags are heuristic |
| V03: 1 (123 Hugo of Santalla; Doreal) | same | orphaned | loop | P2 | |
| V04 Shroud: 1 (124 Charny, Pia, Pray Codex) | same | orphaned | loop | P2 | |
| V05 Holy Lance: 1 (125 Bayezid II gift; Ravenscroft) | same | orphaned | loop | P2 | |
| V06: 1 (126 Baldwin II; Sainte-Chapelle) | same | orphaned | loop | P2 | |
| V07: 1 (127 Axum church; Kiriath-Jearim) | same | orphaned | loop | P2 | |
| V08: 1 (128 Thunder, Perfect Mind) | same | orphaned | loop | P2 | |
| V13: 1 (129 Cipac, Lasso de la Vega, Valeriano) | same | orphaned | loop | P2 | |
| V14 Holy Grail: 1 (130 Sacro Catino, Urraca chalice, de Boron, Priory of Sion) | same | orphaned | loop | P2 | |
| V15: 1 (131 Judas Cyriacus) | same | orphaned | loop | P2 | |
| V24: 1 (132 Arca Santa; Cámara Santa) | same | orphaned | loop | P2 | |
| V26 Black Stone: 1 (133 Qarmatians, sack of Mecca) | same | orphaned | loop | P2 | living sacred object |
| V27 Sacred Tooth Relic: 1 (134 1998 attack; Perahera) | same | orphaned | loop | P2 | living sacred object |
| V28: 1 (135 Codex Parisino-petropolitanus) | same | orphaned | loop | P2 | |
| V33: 1 (136 Dhir Mal) | same | orphaned | loop | P2 | |
| V34: 1 (137 Maspero; pyramid sources) | same | orphaned | loop | P2 | |
| V37: 1 (138 Cernunnos) | same | orphaned | loop | P2 | |
| V53 Rosetta Stone: 1 (139 Lettre à M. Dacier; Philae obelisk) | same | orphaned | loop | P2 | |
| V55: 1 (140 Yinxu) | same | orphaned | loop | P2 | |
| V56: 1 (141 Pernier) | same | orphaned | loop | P2 | |
| V57: 1 (142 Abgar V; acheiropoieta) | same | orphaned | loop | P2 | |
| V58 Lion Man: 1 (143 Löwenmensch overview) | same | orphaned | loop | P2 | |
| V61: 1 (144 Motoori Norinaga) | same | orphaned | loop | P2 | |
| V63: 1 (145 Paryushana) | same | orphaned | loop | P2 | |
| V65: 1 (146 Staff God) | same | orphaned | loop | P2 | |
| V66: 1 (147 Kebra Nagast, Mary of Zion, tabot) | same | orphaned | loop | P2 | living tradition |
| V71: 1 (148 stećak; Radimlja) | same | orphaned | loop | P2 | |
| V73: 1 (149 Stele of Ankh-ef-en-Khonsu) | same | orphaned | loop | P2 | |
| V75: 1 (150 Anthon Transcript) | same | orphaned | loop | P2 | |
| V77: 1 (151 poto mitan) | same | orphaned | loop | P2 | living tradition |
| V78: 1 (152 Scheuberin; Sprenger) | same | orphaned | loop | P2 | |
| V82: 1 (153 Bardo Thodol; Karma Lingpa) | same | orphaned | loop | P2 | |
| V84: 1 (154 Chi Rho) | same | orphaned | loop | P2 | |
| V87: 1 (155 Hitfun) | same | orphaned | loop | P2 | living tradition |
| V88: 1 (156 Vézelay) | same | orphaned | loop | P2 | |
| V90 Ark Tablet: 1 (157 "a third") | strip-11 review F1, 11-15 | needs-Carter's-verdict | Carter (together with 121) | P2 | still on main in vault/v90 and docs/vault/ark-tablet.html |
| Pilgrimage Chichen Itza: 4 (158 pyramid inside, 159 cenote/sacbe sizes, 160 Tzompantli/Caracol, 166 Kukulkan sizes) | run-2316-…-12; strip-12 review F1, 11-15 | orphaned | loop | P2 | 159 rests on dims.js comments only |
| Pilgrimage Delphi: 3 (161 6×15 columns, 162 stadium figures, 163 omphalos mesh/copy) | run-2316-…-12 | orphaned | loop | P2 | |
| Pilgrimage Newgrange: 1 (164 panels resting on Wikipedia + one other source) | same | orphaned | loop | P2 | |
| Museum English panel: 2 (165 v43/v46/v73 quoted translations, 167 v05 silver sleeve line) | run-2316-…-12; strip-12 review F2 | orphaned | loop | P2 | |
| **Kind B**: 209 could-not-open / search-only lines across 146 source logs, to re-read at review | sources/*.md on main | orphaned | reviewer/loop (re-read pass) | P2 | aggregate; see method; not in the 177 |
| **Kind C**: 113 of 193 source logs over 20% Wikipedia (checker warning) | review-checks.js on main snapshot | unclear | atlas/Carter: does the 20% rule apply to logs once the page lists are clean? | P2 | log-only; live pages show 0 Wikipedia links |
| **VR FIXES (open)** | | | | | |
| Portals do not move you in VR (pilot archways: Rotunda ↔ Wing II, atrium ↔ ch02/ch03) | field-report-2026-11-16 #6; vr-fix-order-2026-11-22 #1; VR-STATUS Next 2 | orphaned | VR loop (`loop/vr-portals`); no run has started it | P3 | #187 only culled portals. The 11-28 reply called it "not buildable loop-side"; VR-STATUS Next 2 now lists it as buildable |
| Stick walking that Carter can actually use | 11-16 #7; 11-22 #2; decisions-2026-11-21 (a) | built-awaiting-gates | #191 re-synced `b923d65a`: delta check, GitHub green incl. Lighthouse, merge; then Carter walks it again | P1 | #183 `a95995eb` is on main but Carter's walk overturned it; Carter's yes for #191 is on file (decisions-2026-11-28 item 4) |
| Golden Pilgrimage arch leaves VR and opens the flat site page | 11-16 addendum; 11-22 #6; decisions-2026-11-28 1(a) | orphaned | VR loop (`loop/vr-arch-exit`), Next 3 | P1 | build yes given; merge per item |
| Hallway (Wing II corridor) walls glitch | 11-16 #1; 11-22 #3; VR-STATUS Next 4 | orphaned | VR loop | P3 | no fix record; draw ledger #190 only measured it |
| Floors and ground to match Egypt (ground below the glass, deck floating, floor height) | 11-15 note; 11-16 #2; 11-22 #4; decisions-2026-11-28 item 2 | orphaned | VR loop, Next 5 (measure, before/after shots) | P1 | #169 `5067bc74` is on main but Carter overturned it; Carter's yes to match Egypt |
| RUN THE SKY plaque under the Rotunda dome | 11-22 #5; decisions-2026-11-28 3(a) | orphaned | VR loop, Next 6 | P1 | measure draw calls (Egypt at 158/160) |
| Room sounds uneven (some loud, some quiet, static) | field-report-2026-11-16 #8 | orphaned | propose VR loop (vr-audio-brief.md) | P3 | not in VR-STATUS; no audio commit on main since 11-16 |
| Arcade easter-egg door (hidden symbols to click; Bronze Age) cannot be opened in VR | field-report-2026-11-16 addendum | unclear | atlas/Carter: is the Arcade door in pilot scope? | P3 | #188 makes relic labels tappable, not the symbols; 62862601 took games out of chapter rooms |
| Ground reacts in only one or two rooms (Carter: "partial") | vr-fix-order-2026-11-22 "what works" | unclear | VR loop (may fold into the floors item) | P3 | not in VR-STATUS Next |
| Multiplayer / shared session | field-report-2026-11-16 #4 | held-by-gate | atlas stages the design; Carter commissions | multiplayer (held) | no capability exists |
| Pilgrimage sites walkable inside VR | vr-fix-order-2026-11-22 #6 | parked | Carter: new feature; his 11-28 (a) covers the exit arch only | P5 | |
| Pick up and move relics | vr-fix-order-2026-11-22 #7 | needs-Carter's-verdict | Carter: new feature | P5 | VR-STATUS: "not built" |
| Characters (the Keeper, inhabitants) | vr-fix-order-2026-11-22 #8 | parked | Carter: stage-first by his design; Keeper limits in VR-LOOP | P5 | |
| Ground culling bounds (plant scatters, creatures) | VR-STATUS Next 7 | orphaned | VR loop | P3 | performance follow-up, not from a walk |
| Cut the Spine's ground into ~10 m pieces | VR-STATUS Next 8 | orphaned | VR loop | P3 | performance follow-up |
| Identify scene children "108"/"109" | VR-STATUS Next 9 | orphaned | VR loop | P5 | |
| Readings, later steps (near-field poke, A button, verbatim era plaques, light beam) | VR-STATUS Next 10 | orphaned | VR loop; the artistry part goes to Carter | P3 | |
| Day/weather later steps; more creatures (each needs a source) | VR-STATUS Next 11 | orphaned | VR loop | P5 | |
| Fix the wrong comment in portals.js (order rooms are checked in) | VR-STATUS | orphaned | whoever next touches portals.js | P5 | harmless |

TOTALS: source-flag rows=95 open flags=177; VR done=10 VR open=19
