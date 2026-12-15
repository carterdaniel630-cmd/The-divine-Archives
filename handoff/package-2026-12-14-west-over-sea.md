# PACKAGE — B7: West Over Sea, the design-complete write-up

Date: 2026-12-14. Class: routine staging package under Carter's
fix-note class ruling (2026-12-14, ruling 5), executing his ruling 4
of the same day (the West Over Sea write-up proceeds now). Prepared
by atlas. The body of this package is the Claude-facing write-up of
record, carried in full below the line.

**What this package authorises:** the write-up itself, and Step 0
(the homework: the models study and the line-by-line Chapter 23
read) when its sequence arrives. **What it does not authorise:**
the full build. The build is sequenced behind the catch-up (Carter,
2026-12-14), and the verdict items named in the body — the ship's
name, the town's name, the ship sheet's Carter standards pass, the
town sheet ruling and fifth chimney pot, the 12 NPC sheet passes,
and Design Map Decisions 1–11 — remain Carter's, through the desk
and the sittings. Nothing in this package stages around them.

**Final step (when its sequence arrives):** the build merged to
main and live on the game's own page on the site, with its museum
portal — one build, flat-screen + WebXR, per the body's §1.

---
# WEST OVER SEA — Claude-facing write-up
### Prepared by atlas 2026-12-14 · under Carter's ruling 4 (2026-12-14 13:45 ET)
### Source of record: the Design Map v5.1 + amendments (`viking-game-design-map-v1.md`), the NPC cast note, the ship sheet v3 build note, the town sheet finishing-pass note — all in `~/workspace/your_files/`

**What this document is:** the design-complete West Over Sea package,
written up for the build loop for the first time. Carter's ruling 4
authorises **this write-up and the games format's exemplar path now**.
It does **not** authorise the full build — see the last section.

---

## 1. The game in one paragraph

West Over Sea (from the Old Norse *vestan um haf*, "westward over the
sea" — name ruled by Carter, Dec 7, 2026) is a 3D VR Viking game played
in the browser on the Divine Archives website, the museum's way:
one build, flat-screen + WebXR. One crew on one ship, a home-base town,
a historically accurate storyline that sends the crew out to hunt and
run missions, fighting and raiding ruled in, and shared-live co-op —
phone, headset, and computer in the same session, on the same ship, no
sign-in wall. Its primary home is **its own page on the site**, with a
door/portal inside the museum (Dec 9, 2026 amendment — the Arcade
cabinet is no longer the required entry); the app is a second jump-in
door into the same world. Everything in it comes from the Archives'
own Norse well (Chapter 23 + Episode 12); where the record runs out,
the game stops instead of inventing.

## 2. Settled foundations (do not re-open)

- **Form:** basic in content scope — one ship, one town, one storyline
  of missions — with cross-device co-op core and non-negotiable
  (Design Map §2; Carter's confirmation of that reading is Decision 10,
  still his).
- **Multiplayer architecture — DECIDED:** WebRTC mesh, "borrowed
  introductions, relay in the walls." Browsers connect directly; crew
  2–6 comfortably, 8 at cap; introductions via a public relay commons
  with a pre-designed rendezvous fallback; host-authoritative state
  with host handoff; Cloudflare TURN relay fallback; spatial voice;
  all behind the museum's presence-provider seam — one networked
  provider shared by the museum and the game. Solo play runs the same
  build on the local provider.
- **Storyline — the blot year**, drawn by lot on Carter's word
  (Dec 7, 2026), reversible on his word. A year of seasons; the blots
  are its anchors ("for a good year and peace"); hunting and missions
  between them. Consequence: the **Uppsala Run finishes first** among
  the far waters; the Iceland Crossing follows.
- **Models:** *Sail* primary (mechanics); *Black Flag* for ship-handling
  degree and crew song; *Pirates of the Caribbean* **style only** —
  where style conflicts with the record, the record wins. Sea shanties
  are a later age-of-sail form and are never presented as Viking
  practice; the crew-song's period form is Carter's Decision 9.
- **Truth standard:** Norse well only; myth labelled myth; no horned
  helmets; no dragon-head prow (the real Oseberg prow is a spiral);
  real finds or nothing; Wikipedia/Wikisource barred.
- **Death/wounds** (Carter's standing rule for the game): health
  depletes through real wounds; at zero the character is DOWN, carried
  home, recovers with wound/scar; death only in written storyline
  beats; blood representative, never spectacle.
- **The chart — DESIGNED:** four waters at ~1/100 real distance,
  45–60 minutes to cross in fair wind. Home Fjord (~8 min end to end),
  the Coast Road (5–8 min legs), the Uppsala Run (~20 min), the
  Iceland Crossing (25–30 min). The chart is an in-world object that
  fills in as the crew sails; no minimap.

## 3. The build order (decided in the Design Map, §10 closed items)

- **Step 0 — homework, before any building leans on it:** the models
  study (*Sail*'s communication / hand-offs / combat / fishing;
  *Black Flag*'s handling and crew song — take/leave list per
  mechanic, judged against the record) and the line-by-line Chapter 23
  read (locks the voyage/achievement list; sources or strikes the
  chart's game-ground and the hunting grounds).
- **Step 1 — the shared ship:** one ship on one stretch of home-fjord
  water; the networked presence provider behind the museum's seam;
  the ship's stations worked by a crew together; solo on the local
  provider. Scenery never leads; the shared ship does.
- **Step 2 — the Home Fjord and the town:** the hub, the hall, the
  store, town life. (The city-raiser one-district proof opens this
  step if Carter confirms it — Decision 11; otherwise the town is
  built on the pilgrimage kit pattern + Environment Pass dressing.)
- **Step 3 — the Coast Road and the rival fjord:** the mission water
  and the enemy.
- **Step 4 — the Uppsala Run:** the blot year's far pole.
- **Step 5 — the Iceland Crossing.**
- **Step 6 — the storyline's mission chain, end to end.**

Sailing mechanics note: no built boat/sailing mechanics exist anywhere
in the record (searched exhaustively, three times). The sailing layer
at Design Map §5 is **designed and labelled designed** — hand-worked
stations, wind as the engine, sea state, damage repairable at home out
of the ship's stores. If a built version ever surfaces, it replaces
the design.

## 4. The settled cast

**The eight mains** (in-game names are generated Old Norse names per
Carter's Dec 9 ruling; real names live in build records only):

| In-game | Person | Role (settled) | Sheet state |
|---|---|---|---|
| DISDAIN | Carter | The leader (chieftain) | v7 — standards pass done, Carter approved |
| ASTRID | Cheyenne | The leader's wife, ruling couple | v7 — settled by Carter ("the one that we go with") |
| THORA | Patience | Keeper of the stores and keys | v9 — royalty wardrobe lift, keys + owl companion |
| LEIF | Seth | Patience's son; leader's nephew; Jeff's grandson | v3 — standards pass done |
| STEN | Jeff | The elder; former leader; the leader's right hand | **FLAGGED — see §7** |
| BJORN | Garrett | Crewman (the warrior sheet) | v5 — standards pass done |
| ASTA | — (elder woman, main cast) | Main cast | **FLAGGED — see §7** |
| ERIK | — (crewman, main cast) | Main cast | **FLAGGED — see §7** |

Royalty wardrobe standard binds the ruling family (Birka-grade, gold
and costly cloth, historically accurate). The anatomy gate binds every
sheet (exactly two arms/legs/hands per view).

**The townsfolk (NPC cast v1, Dec 9, 2026):** twelve named townsfolk,
each anchored to a trade station (Koll shipwright, Svein smith, Orm
fisher, Bera sail-maker, Halli skald, Gudrun trader, Aslak ferryman,
Yrsa brewer, Finn shepherd-farmer, Una herb-wife, Bardi deckhand lad,
Halla weaver), built on the six-base inhabitant system with the
variation and spread rules in the cast note. **Seven are playable**
(Carter's ruling, Dec 9): Finn, Bardi, Halla, Koll, Svein, Orm, Halli.
The other five (Aslak, Yrsa, Gudrun, Bera, Una) are named interactive
NPCs; an unnamed background tier fills the town beyond them.

**Character stories: not written.** Carter: "we will work on the
character stories soon" — when the work starts, the order characters
are taken in is picked by lot. Every card's storyline, skills,
strengths and weaknesses stay OPEN until that work lands.

## 5. Ship and town — settled sheets

**The ship — sheet v3 COMPLETE on its internal checks (8/8 PASS,**
build note 2026-12-09): Oseberg pattern; 12 strakes per side; 15 oar
pairs / 15 benches / 15 sea chests; square sail, madder-red and undyed
stripes; steerboard starboard aft; SPIRAL prow (dragon head ruled
OUT); shields off. The plan, midships section, and oar-bank callout
are drawn by construction (exact counts); the generated views are
v2's passing artwork, preserved. Named nits stand in the build note
(the SIDE steerboard's rectangular silhouette chief among them).
**Her name is still Carter's:** Bára · Visundr · Hrafn — unchosen.

**The town — sheet FINISHED** (`town-sheet-finished.png`): the four
ruled drawn fixes landed and pixel-verified (duplicate labels struck,
runestones re-carved in true Younger Futhark, four chimney pots
painted out, stray harbour label removed); checks 1–4 pass, check 5
PARTIAL on named items. **Outstanding, Carter's:** a **fifth chimney
pot** on the sail loft (found by the finishing pass, outside its fix
list — one short drawn correction removes it when he orders it); the
harbour panel's obliquity and the masted ferry are his reserved items.
**The town's name is still Carter's:** Hofsvík · Hǫfn · Bakki —
unchosen; the sheet's title stays THE HOME TOWN until he rules.

## 6. The games-exemplar role (why this write-up exists now)

Under the template-ready gate (ruling 3), the **games format** cannot
lock until 3–5 exemplars are certified at the full bar and shipped.
The exemplar path, per ruling 4:

1. **Bench games first** — the cheaper exemplars (Senet, Royal Game of
   Ur — both ruled GOOD on the bench and awaiting production crossing;
   Goose Room v2 awaiting Carter's play; Hnefatafl already built) lock
   the board-game pattern: a 3D room you walk into, pieces picked up
   and placed, lore-integrated mechanics + built-in source citations
   (the Dec 10 standard), instructions as physical objects.
2. **West Over Sea is the format's deep exemplar** — the one design in
   the estate that proves the *world* pattern (walkable 3D world,
   shared-live crew, stations, missions) the other spokes' big games
   will copy. Its build steps (§3) are sequenced so the template
   learns from it in order: shared ship first, scenery never first.

## 7. Flagged — not verified from the records (not invented here)

- **STEN (Jeff) sheet status conflicts in the record.** The Design
  Map's roster addendum (Dec 7) records his sheet as queued for
  Dec 8; the redesign plan's appendix flags a standing conflict —
  settled in one record, v1 awaiting verdict in another. Settle by
  one desk lookup before any bundle leans on his sheet.
  **RESOLVED 2026-12-14 (desk lookup):** the crew record — the one
  home for cast sheet states — carries Carter's ruling of
  2026-12-08: **Sten v1 ruled GOOD, settled as built**, four nits on
  record as second-pass items. The "awaiting verdict" readings are
  superseded; bundles may lean on the settled state.
- **ASTA and ERIK sheets:** both are named as mains in the Dec 9 NPC
  cast note, but no sheet build notes for either were found in the
  records read for this write-up. Their sheet state is unverified
  here, not assumed.
- **Ship sheet v3's Carter standards pass:** the build note's own
  status line reads "awaiting Carter's standards pass," while its
  eight internal checks all pass. The internal checks are verified;
  Carter's pass is recorded as still owed in the note itself.
- **Working shipboard roles** (steersman, sail-master, lookout,
  cook, shipwright) are designed as stations but are **not named in
  the Archives' material read for the map** — Carter's Decision 4
  confirms or sources them before they enter the roster as the
  record's figures.
- **The store's money mechanic** (silver by weight) is grounded in
  the period but not named in the Archives' material — Decision 3.

## 8. Carter's open decisions (Design Map §10 — his, unchanged)

1. What the missions add up to (Season's Work / Earn the Saga / mix).
2. Mission types and trade voyages; where hunting sits in the mix.
3. The store's money. 4. The working roles. 5. Roles/jobs for Bjorn
and Leif; roster size beyond the settled cast. 6. Whether Thora keeps
the town store as well as the ship's stores (+ her small key bunch).
7. Hnefatafl inside this game or its own Arcade piece. 8. The "play
spoke" — new spoke or games-layer name. 9. The crew's song form.
10. The "basic" reading, one-line confirmation. 11. The city-raiser
pointer / one-district proof. Plus the two names (ship, town) and the
fifth chimney pot.

## 9. What is NOT authorised

- **The full build is NOT authorised.** It stays sequenced behind
  the catch-up (Carter's standing sequencing, kept by ruling 4).
  Nothing in this write-up starts construction.
- What ruling 4 authorises is exactly: this write-up, and the games
  format's exemplar path (§6) proceeding — bench-game exemplars and,
  when its build step is called in sequence, West Over Sea as the
  deep exemplar.
- No spend, no sign-in, no new surface area. The design package is
  complete on paper; paper is where it stays until the sequence
  reaches it or Carter rules otherwise.
