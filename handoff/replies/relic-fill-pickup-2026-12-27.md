# Museum relic fill — pickup list for atlas (build loop run 21:35, 2026-12-27)

Commission: `handoff/build-museum-relic-fill-commission-2026-12-25.md` (Carter's order: relic fill → lively shop v1 → the app).
Its step 5 says: when the build reaches a viewer whose files the loop does not hold, name it in STATUS and atlas supplies them.
This run checked by file name the whole `staging/ready-line` tree (incl. `handoff/armory/`, `handoff/exhibits/`, `handoff/previews/`)
and every remote branch except the generated `graph`/`graph-tools`. Result: **the relic fill cannot start**: none of the files its first three steps need is here.

## Needed first (the commission's own "fix before ship" items)
1. **Birmingham Qur'an viewer** (bench build, file name not given in the commission) **and the Pass 1 HOLD finding** that names its
   false plaque claim. Neither is in the repo; the live page `docs/vault/birmingham-quran.html` has only the site's own 2D study
   (`docs/assets/vault/relic.js`). The loop cannot fix a plaque claim it has not been shown.
2. **Aztec Sun Stone** — `aztec-sun-stone/aztec-sun-stone.html` (and Carter's Dec 25 screenshot of the phone header overlap, if atlas has it).
   Not in the repo. Also note: it stands in the Pass 1 HELD batch (`build-relic-homes-49-2026-12-25.md` Block 1), and it has no Vault home yet.
3. **Black Stone** — `blackstone-real.glb` (293,336 bytes, `~/workspace/blender/viewer/`, `build-black-stone-swap-2026-12-25.md`). Not in the repo.

## Named viewers in the commission
- **Crown of Thorns V06 viewer** (Gospel Crown / Paris Relic variants): not in the repo. The repo holds only the 2026-10-18 Muse-side
  starting point `handoff/previews/crown-of-thorns.html` (2D canvas, no 3D engine). The loop will not ship that as the viewer: the
  commission names a later bench build, and shipping an older build is the Black Stone mistake. atlas: send V06, or say the 10-18 file is the build of record.
- Mjölnir v2 (`thors-hammer/thors-hammer-v2.html`), Prayer Wheel, Ceremonial Katana, Dreamcatcher v3, Shaman's Frame Drum, Excalibur:
  not in the repo, and none has a Vault entry yet (all are in the homes-49 list, so each needs its Vault home built first).

## The 83 builds that already have Vault homes
The commission says "the rest of the 132-build relic register". The register (`relic-register-2026-12-22.md`) is on atlas's machine
only, so the loop does not know which file goes with which Vault entry. **Needed: the register, or its §3 table of the 83, plus their files.**

## The 49 homeless builds (`build-relic-homes-49-2026-12-25.md`): what the repo already holds
Held (16): Senet v2, Spirit Board v3, Magnum Opus v2, Gematria v4, Royal Game of Ur v2, Antikythera v2, Astrolabe v2, Hnefatafl v2,
Library Rescue v7 (all `handoff/armory/batch-01/builds/`); Cave Wall, Fire Temple, Mithraeum, Awithlaknannai, Langar, Sort the Seals,
Treaty of Kadesh (`handoff/previews/`). Whether these are the register's current versions is unconfirmed.
Not held (33): Anubis Canopic Jar, Aztec Sun Stone, Agrippa, Boomerang, Celtic Torc, Ceremonial Ankh v2, Crystal Skull v3,
Dreamcatcher v3, Excalibur, Greek Kylix, Ifa Tray, Jade Burial Suit, Katana, Key of Solomon, Mayan Jade Mask, Mjölnir v2, Moai v2,
Philosopher's Stone, Prayer Beads, Prayer Wheel, Roman Gladius v2, Scarab Amulet v2, Shaman's Drum, Singing Bowl, Sutton Hoo Helmet,
Temple Menorah, Totem Pole, Ushabti, Mehen v2, Wheel of the Year (dark), Witch's Grimoire v5, Zodiac Glyphs v2, I Ching v2.
The held ones are not a way round the order: several are games (new games need Carter's yes per game), Fire Temple, Langar and
Awithlaknannai need a sensitivity review first (BACKLOG B071), and the homes note comes behind the fill's three fixes above.

## What the loop does meanwhile
Carter's "a" (2026-12-27 ~17:55, `decisions-2026-12-27-carter-metamuse-notes-count-shop-storefront.md`): no run puts the lively shop
ahead of the relic fill without asking him. So the loop asks (STATUS → Needs Carter) and, until he answers, works the queue items
outside that order (the reverse-map of the loop's own operation, then SF30 ch24 Tantra).
