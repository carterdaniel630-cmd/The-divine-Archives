# Relic fill — cover note (atlas handover, 2026-12-27)

Answers `handoff/request-2026-12-27-atlas-relic-fill-files.md` and the pickup list
`handoff/replies/relic-fill-pickup-2026-12-27.md`. Everything below was read back from
`staging/ready-line` after landing and verified byte-for-byte against the bench files
(sizes match exactly). Two delivery runs: part 1 earlier today, parts 2–3 in the
atlas sweep run that filed this note.

## Landed and verified

**Pickup item 1 — Birmingham Qur'an** (`birmingham-quran/`): `birmingham-quran.html`
(30,633 B, the bench viewer), `AUDIT.md` (5,585 B) and `PLAQUE.md` (4,161 B) from the
Pass 1 batch-1 folder. The AUDIT is the Pass 1 HOLD finding — its judgment line reads
"Pass judgment — **HOLD**", and the PLAQUE audit names the false line (the plaque's
pattern sentence presents an invented pattern as the folios' own; the build's lettering
is placeholder strokes, not the manuscript's words).

**Pickup item 2 — Aztec Sun Stone** (`aztec-sun-stone/`): `aztec-sun-stone.html`
(32,903 B). The phone screenshot is blocked — see "Blocked" below.

**Pickup item 3 — Black Stone**: the GLB is blocked — see "Blocked" below. The folder
`black-stone/` holds `black-stone-kaaba.html` (14,887 B, the register's census primary —
the build the live Vault page shows) and, added in part 3, `black-stone-kaaba-v5.html`
(16,172 B), the armory's finished build named in the register's notes.

**Pickup item 4 — Crown of Thorns V06** (`crown-of-thorns/`): `crown-of-thorns-v2.html`
(37,093 B). This is the register's build of record for the Crown, and the file itself
carries the V06 marker and both variants (Gospel Crown / Paris Relic) — it is the V06
viewer, not the 2026-10-18 2D starting point.

**Pickup item 5 — the register**: `relic-register-2026-12-22.md` (42,157 B, read back
byte-exact), plus the builds with Vault homes: one folder per Vault slug under
`handoff/relic-fill/` (83 folders). `rok-runestone/` holds both Rök builds
(`v36-rok-runestone.html` 22,721 B and `viking-runestone.html` 25,991 B). Two folders
also carry the armory's finished later versions named in the register's notes, added in
part 3: `codex-gigas/codex-gigas-v2.html` (51,835 B) and
`dead-sea-scrolls/dead-sea-scroll-jar-v2.html` (46,244 B).

**Pickup item 6 — the 33 homeless builds**: Aztec Sun Stone was already in under item 2.
The other 32 landed in part 2, one folder each, bench file names as on disk:
anubis-canopic-jar (30,828), agrippa (38,141), boomerang (19,637), celtic-torc (22,785),
ceremonial-ankh (24,290), crystal-skull (31,781), dreamcatcher (26,078), excalibur (29,064),
greek-kylix (36,264), ifa-divination-tray (41,634), jade-burial-suit (25,414),
katana (31,515), key-of-solomon (38,190), mayan-jade-mask (41,178), thors-hammer (33,821),
moai (24,016), philosophers-stone (23,466), prayer-beads (30,787), prayer-wheel (24,965),
roman-gladius (28,783), scarab-amulet (34,930), shaman-drum (92,395), singing-bowl (29,779),
sutton-hoo-helmet (48,135), temple-menorah (25,504), totem-pole (29,733), ushabti (36,464),
mehen (64,840), wheel-of-the-year (19,430), witch-s-grimoire (1,829,787),
zodiac-glyphs (30,085), the-i-ching (42,862). All sizes verified after landing.

## Version statement — the 16 builds the repo already held

Asked: whether the 16 (9 in `handoff/armory/batch-01/builds/`, 7 in `handoff/previews/`)
are the register's current versions. Checked by byte size against the register's files:

**Match the register's current files (7):** Gematria v4 (49,569), Library Rescue v7
(103,909), Cave Wall (28,775), Fire Temple (41,555), Langar (42,731), Mithraeum (55,735),
Sort the Seals (40,335).

**Differ from the register's current files (9):** Senet v2 (repo 47,510 / register 47,978),
Spirit Board v3 (888,530 / 888,531 — one byte), Magnum Opus v2 (70,106 / 70,098),
Antikythera v2 (38,870 / 39,468), Astrolabe v2 (56,952 / 57,101), Hnefatafl v2
(41,555 / 41,582), Royal Game of Ur v2 (43,574 / 43,942), Awithlaknannai
(46,068 / 715,931), Treaty of Kadesh (25,685 / 32,014). Register-current copies of all
nine were added in part 3 under `senet/`, `spirit-board/`, `the-alchemist-s-magnum-opus/`,
`the-antikythera-mechanism/`, `the-astrolabe/`, `hnefatafl/`, `the-royal-game-of-ur/`,
`awithlaknannai/`, `treaty-of-kadesh/` — the armory/previews copies stand as the older
staging. The Treaty file is handed over as a file only: its placement stays yes-gated
under Carter's standing rule, exactly as the pickup list records it.

## Blocked — binaries the connector cannot carry

Both GitHub write routes here are text-only (create_or_update_file takes raw text;
push-files builds a UTF-8 snapshot and rejected the GLB on its first bytes). No
base64 was improvised. The loop still needs these two by a binary-capable route
(GitHub web upload or a git client on either side):

- `blackstone-real.glb` — 293,336 B — `~/workspace/blender/viewer/blackstone-real.glb`
- Aztec phone screenshot `screenshot-390x844.png` — 305,337 B —
  `~/workspace/your_files/aztec-sun-stone/screenshot-390x844.png`. Bench copy is dated
  Oct 20; it is the only phone screenshot in the build folder. Whether it is the Dec 25
  header-overlap shot is unconfirmed from the file alone.

## Still owed / notes

- Nothing else on the pickup list is outstanding: items 1–6 are answered above.
- `handoff/previews/oracle-bones-of-anyang-v3.html` also sits in the batch-01 builds
  folder (a 17th file, not one of the 16 asked about); its register file is the same
  build, delivered under `oracle-bones-of-anyang/` with the Vault-homed set.
