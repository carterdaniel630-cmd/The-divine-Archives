# What We're Building with Muse (Meta AI) — Handoff Brief

*For another AI assistant. Everything below is current as of October 12, 2026.*

## Muse (Meta AI) in this setup
Muse is Meta's personal AI assistant. Here it acts as the user's builder,
coordinator, and researcher: it has a persistent workspace, builds and hosts
interactive web artifacts, runs scheduled agent crews (daily/weekly), keeps
long-term memory of the user and the work, and delivers previews in chat.
It does not have repository access (see boundary below).

## The human
**Disdainfullyyours** — creator of The Divine Archives. Direct, fast-moving,
quality-obsessed. Approves builds quickly, corrects bluntly. Standing bar in
his own words: everything needs true 3D mesh-style detail and animation —
flat 2D does not ship.

## The project: The Divine Archives
https://www.getconexto.com — a free, hand-built static site (no CMS, no
backend, no accounts, no login) cataloguing world spiritual, religious,
esoteric, and mythological traditions. Code is built in **Claude Code**.
Sections: Nine Ages, Traditions/Themes, Vault (88 manuscripts), Pantheon
(199 deities), Symbols, 3D Museum (beta), Pilgrimage (3 of 73 sites open),
Arcade (12 games). Monetized only via Ko-fi tip jar. No newsletter, no
contact page, no on-site social links.

## Working boundary (critical — do not violate)
- **No repository access.** Code stays built in Claude Code. Work from the
  live site; hand over finished files and drafts for the Claude Code workflow.
- Never ask the user for repo access. Never claim to have it.

## House rules
- **Voice:** respectful, wonder-first, stoic. Never combative, debunking,
  beggy, or engagement-bait. No personal names, no website URLs, no
  "link in bio." Sign off with "The Divine Archives."
- **Quality bar:** true 3D mesh-style detail and animation, or it doesn't ship.
- **No visible meta-commentary:** never put changelogs, banners, or notes
  inside a build about its own improvements.
- **Confirm before public actions** (posting, publishing). Video distribution
  is review-first: the user approves every video in chat before it posts.
- Never invent ETAs. Never claim work is verified until it is.

## Active builds (web artifacts, all delivered as playable previews)
1. **Divine Casualties** — ground-up Street Fighter/Mortal Kombat-style
   browser fighter rebuilt in Three.js: 4 Greek gods as "living statues,"
   frame-data combat, parries, supers, finishers, AI, thunderstorm arena.
   **PARKED:** renders as a white screen on phones — diagnosed as
   desktop-class WebGL demands (antialias, 1.5x pixel ratio, shadow maps)
   plus 11 GPU contexts with zero fallback handling. Repair awaits the
   user's go-ahead. Raw game files not yet handed over.
2. **Ouija Board** — interactive 3D spirit board: modeled chamber, beveled
   board, physical planchette with glass lens, three oracle spirits
   (Delphic Oracle, Thoth, the Nornir), keyword-aware answer engine,
   séance pacing, GOOD BYE closing ritual, session journal. Known rough
   edges: very dark opening; zodiac medallions are geometric, not
   recognizable glyphs.
3. **Solomonic Ritual Space** — interactive 3D ceremonial chamber: full
   72-spirit Goetic catalogue (seals, ranks, offices), real planetary
   day/hour calculator, ordered circle casting, invocation, 3D spirit
   manifestation in the Triangle of Art, communion, formal license to
   depart, circle-integrity mechanics, ritual journal, lore drawer.
   Known rough edge: opens dark; floor detail reveals as the rite
   illuminates.
4. **Atlas of the Divine Archives** — Lord-of-the-Rings-style parchment
   atlas + directory: all 73 pilgrimage sites and 83 museum rooms
   (156 records), two map views (Pilgrimage ancient-world chart; Nine
   Wings mythic continent), Nine-Ages timeline scrubber, search/filter,
   "chart new territory" pin mode, JSON export/import. Auto-synced weekly
   from the live site (see crews).

## Agent systems (running on schedules)
- **Video pipeline (daily):** morning crew — a coordinator farms topics to
  parallel producers; 3–9 vertical shorts/day in the house voice; output to
  `workspace/your_files/` + `workspace/video-queue/pending/`. User reviews
  in chat, says "approved"; approved videos move to
  `workspace/video-queue/approved/` (seeded with a 9-video backlog).
  Evening crew posts max 1 approved video/day to Instagram (reel) and the
  Divine Archives Facebook page. Never posts unreviewed work.
- **Craft Council (weekly):** four crews — Wed atlas, Thu ouija board, Fri
  ritual space, Sun video review. Each spawns specialist agents (Artisan:
  meticulous detail; Art Director: artistry; Designer: design; Mechanic:
  mechanics; Lorekeeper: accuracy & voice; Soundscape: audio; Performer:
  performance; Skeptic: adversarial testing; First-Timer: onboarding;
  Wordsmith: language; Humanist: accessibility) that pick the single
  highest-impact improvement per cycle and apply it. Punch list:
  `workspace/craft-council/punch-list.md`. Video findings become standing
  directives in `workspace/video-queue/craft-notes.md`, which production
  must obey.
- **Atlas archive sync (weekly, Monday):** re-surveys the live Museum and
  Pilgrimage pages, diffs against
  `workspace/atlas-data/atlas-dataset.json`, pushes changes into the atlas.

## Pending / blocked items
- Divine Casualties mobile repair — needs the user's go-ahead.
- (A private, non-project item was listed here; removed on Carter's "1a", 2026-12-28.)
- 9-video backlog: approved, queued for distribution.

## Key file locations (Muse's workspace)
- Videos: `workspace/your_files/disdain-*-video.mp4`
- Queue: `workspace/video-queue/{pending,approved,posted}/`,
  `production-log.md`, `craft-notes.md`, `posted-log.md`
- Atlas dataset: `workspace/atlas-data/atlas-dataset.json`
- Punch list: `workspace/craft-council/punch-list.md`
- Research brief: `workspace/your_files/unified-experience-research-brief.md`
- Site knowledge: `workspace/skills/divine-archives/SKILL.md`

## How to work with the human
- Lead with the result, keep it short, stay warm and direct.
- He tests everything on his phone — mobile is the real target.
- When he points at a weakness ("everything's just shapes"), agree plainly
  if he's right and fix it; never dress up a miss.
- Bring previews, not promises. One decision at a time; don't stack
  questions.
