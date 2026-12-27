# THE GAMEPLAY STUDY LOOP

### A standing system for Divine Casualties and The Tomb Robber — ordered by Carter, 2026-11-06 13:10 ET

**Carter's order, in his words:** "put in a mechanism that will study the game play and set up the system allowing for it to get better through it."

**Why this exists:** on 2026-11-06 Carter rejected five rounds of one-shot art and content attempts in a single morning. Each round fixed the fault he named and quietly traded something else away. His ruling: the games stop improving by single heroic builds and start improving **through a system** — play is studied, the study is scored against fixed standards, the failures become the next build order, and the wheel turns until everything passes. The v5 build now running is **pass 1** of this loop, not a final answer.

**One-line definition of the whole system:** *machines and scripted players play the games, a fixed scorecard grades the play against written standards, every failure becomes a written fix, and nothing reaches Carter until every gate is green.*

---

## §0 — THE RESTRICTIONS (written first, before the machinery — the bubble this system is born inside)

1. **Carter's verdict is the only final gate.** The loop can pass a build as a *candidate*. Only Carter makes it *the game*. His verdicts are recorded word for word, and every verdict becomes written gates (see §5) — the loop learns his eye in writing, never from memory or mood.
2. **No build is ever passed on paperwork alone.** A gate passes on evidence — a capture, a log, a measurement — never on a builder's say-so, a code reading, or a summary. If the evidence file doesn't exist, the gate is FAIL.
3. **Record content is never invented.** Lore, dialogue, inscriptions, names and story come only from The Divine Archives' record, under the Record-Backed Game Bible (`~/workspace/your_files/gba-roms/v5-record-bible.md`). The loop may measure record compliance; it may never "fix" a gap by inventing content. Where the record is silent, games use movement and challenge only.
4. **The scorecard is fixed inside a pass.** Gates may only change *between* passes, and only for two reasons: Carter's verdict, or measured evidence that a gate itself is wrong (the change and its reason are written into the gate's history). Nobody moves a gate mid-pass to make a build pass.
5. **The scorer is never the builder.** Whoever built a pass does not score it. Scoring is an independent run, the same separation the build loop already uses for merge-on-green review.
6. **Failures are never hidden or averaged away.** One red gate holds the whole build. Scores are reported per gate, with the failing evidence named — never as a single blended percentage.
7. **Small captures are not evidence.** Sprite and face gates are judged on captures at readable size, in real 240×160 scenes — the lesson of 2026-11-06, when small emulator captures masked scrambled sprites that Carter's phone screenshots exposed instantly.

---

## §1 — THE FIVE STAGES

### Stage 1 — PLAY
Scripted players run the actual game files (.gba ROMs — the real thing, not a description of it) in the emulator harness already proven across the v4/v5 work (mGBA/libmgba, scripted key input + memory dumps + screenshots; harness scripts live with each build, e.g. `~/workspace/your_files/gba-roms/v4/scripts/`).

Three player profiles run every pass, because one style of play hides faults the others expose:

- **Careful** — fights what blocks the path, hugs walls, uses shrines/saves, explores side rooms. Tests whether the game can be *finished properly*.
- **Reckless** — charges, skips optional rooms, takes hits, never retreats. Tests whether the game stays fair when played badly.
- **Speedrun** — takes the shortest known route, skips everything skippable. Tests whether the spine of the game holds and how much of the world is dead weight.

Every run produces **telemetry** (the run's measured facts): deaths and the room each happened in · time per room, realm/region and duel · hits taken and dealt · every point where the player made no progress for 60 seconds of game time (a *stuck point*) · rooms never entered by any profile (the *unused-area list*) · save and continue behaviour. Frame sequences are captured throughout, at readable size, one set per major scene.

### Stage 2 — STUDY
The play is compared against the standing standards. These already exist and are binding; the loop does not invent new taste each pass:

- **The measured commercial sprite language** — options-5 NOTES (`~/workspace/your_files/gba-roms/v4/sprite-options-5/NOTES.md`): real GBA sprite sheets (Mega Man Zero, Dragon Ball Z, Astro Boy) measured pixel by pixel — 13–16 colours per sprite, 3–4 hard tones per material in chunky shapes, hue-shifted shading, outlines tinted to each material.
- **The animation timing research** — `~/workspace/research_notes/gba-peak-techniques-20261106-1430/report.md`: attacks of 3–8 frames with *uneven* timing (held anticipation, a one-tick smear, recovery), weapons as separate travelling sprites, hit-stop / knockback / shake ranges. (The report's own honesty rule stands: published facts are facts; the frame ranges are build targets, not gospel about any named game.)
- **The face, motion and portrait proofs** — options-6 NOTES (`~/workspace/your_files/gba-roms/v4/sprite-options-6/`), approved by Carter 2026-11-06 12:31.
- **The scale laws** — duel figures ~104–116 px tall · walking figures 36–40 px with big-head proportions · trees at least 1.5× a walking figure · the world always bigger than its people. (Carter, 2026-11-06: "the character shouldn't be bigger than the trees.")
- **The Record-Backed Game Bible** — `~/workspace/your_files/gba-roms/v5-record-bible.md`: every named thing in the games marked RECORDED / GENERIC / INVENTED, with dispositions.
- **Carter's verdict history** — every rejection he gave on 2026-11-06 became a rule and is quoted in the gates below, with its date. This section grows: each new verdict he gives is added the same day.

### Stage 3 — SCORE
A fixed scorecard — the same gates every pass (§2). Each gate returns **PASS** or **FAIL**, names its **evidence file**, and says one plain sentence about what was seen. Machine-checkable gates are machine-checked. Gates that need an eye are scored by the independent scorer looking at named frame evidence — and the scorecard *says* which kind each gate is, so judgment is never dressed up as automation.

### Stage 4 — FIX LIST
Every failed gate converts automatically into the next pass's build order: severity-ordered (game-breaking first, then record breaches, then difficulty, then art), each item naming the gate it failed and the evidence file that proves it. **The fix list is the only way work enters the next pass** — plus Carter's new verdicts, which enter as new or changed gates. No builder freelances improvements the scorecard didn't ask for; unasked changes are how round *n*'s fix became round *n+1*'s fault.

### Stage 5 — REPEAT
Passes continue until every gate is green. Only then does the build go to Carter's desk **as a candidate**. His phone play is the real test the harness can only approximate — when his verdict comes back, it is written into the gates (new gates, changed thresholds, or confirmation that a gate matches his eye) and the loop turns again. The loop never declares the games "done"; it declares them *candidates*, and Carter declares them done.

---

## §2 — THE GATE LIST (fixed scorecard)

*Kind key — **M** = machine-measured (a script produces the number) · **E** = eye gate (an independent scorer judges named frame evidence; recorded as judgment, never as measurement) · **M+E** = machine produces the evidence, an eye confirms it.*

### A — The game runs true
| Gate | What it checks | How it's measured | Evidence | Source of the standard |
|---|---|---|---|---|
| A1 Coherence | The game boots, reaches title and play, and **no sprite renders scrambled or in pieces** in any captured scene | Harness boot + capture set of every major scene, read at readable size | Capture set per build | The DISPCNT bit-6 lesson, 2026-11-06 (AGENTS.md): v1–v3 shipped scrambled sprites that small captures masked |
| A2 Reachability | Every room, pickup, boss and exit can actually be reached | Whole-map path search (BFS — a flood-fill that proves a route exists) over the shipped maps | BFS log, must read 100% with zero problems | v3/v4 build discipline |
| A3 Save & continue | Saving writes the correct bytes; continuing restores the saved place and state | Memory dump of the save bytes + continue run by the most honest method the harness allows, method disclosed | Save dump + continue log | v4 verification standard (two disclosed halves) |
| A4 Performance | The game holds the GBA's 60 frames a second in its busiest scenes (duels, crowded rooms) | Frame-rate counter in the harness during the heaviest scenes of each profile run | Performance log naming any dip and its room | THE STANDARD — a piece is only as good as it runs on the player's device |

### B — The play is right (scripted-player telemetry)
| Gate | What it checks | How it's measured | Evidence | Source |
|---|---|---|---|---|
| B1 Finishable | The careful profile finishes each game end to end — final boss beaten, ending reached | Full scripted session per game | Session log + ending capture | v4 realm-1 standard, extended to the whole game |
| B2 Difficulty band | Deaths and time per realm/region and per duel fall inside a target band — **too easy fails too** | Telemetry per stage vs the band. Pass-1 bands (provisional, tightened by evidence between passes): careful profile 0–3 deaths per realm/region, 1–3 attempts per boss duel; reckless finishes but dies clearly more; speedrun completes the spine without forced detours | Telemetry table per stage | Carter's v4 bar (2026-11-05): "several lives and ways to get more… hard to beat" — depth and difficulty at Pokémon level (2026-11-06 08:42) |
| B3 No stuck points | No profile is ever stuck with no progress for 60+ seconds of game time outside a boss fight | Stuck-point events in telemetry; every event must be zero, or named with room + cause and converted to a fix | Stuck-point log | Harness lesson from v4 (scripted players die by patience, not bugs — real stuck points must be distinguishable from that) |
| B4 No dead world | Every room is entered by at least one profile, or carries a written purpose (secret / optional / recorded set-piece). Combat works in every facing | Unused-area list + per-facing combat verification | Unused-area list; facing test log | v4 combat verification method |
| B5 Hit feel | Hits land with the researched feedback: hit-stop in the light/heavy ranges, knockback, small screen shake | Frame sequences at the moment of contact, counted against the research ranges (hit-stop light ~3–4 frames / heavy ~6–9; shake 1–4 px; knockback ≈0.25–1 character widths) | Contact frame strips + counts | Animation timing research report (ranges = build targets) |

### C — The art holds (frame evidence, measured where possible)
| Gate | What it checks | How it's measured | Evidence | Source |
|---|---|---|---|---|
| C1 Scale | Duel figures 104–116 px tall; walking figures 36–40 px; trees ≥1.5× a walking figure | Pixel measurement on captures and asset files | Measurement table per figure | Carter, 2026-11-06 (Zeus "too tall" 11:53; trees 11:54); options-2/3 findings |
| C2 Cel discipline | Every figure: 3–4 tones per material in chunky shapes; **no dithering, no gradients, no soft edges**; 13–16 colours per sprite piece (composite totals stay in the proven ~55 budget) | Colour/tone counts from the asset files (machine) + capture inspection (eye) | Palette count table + captures | Options-5 measured study of commercial sheets |
| C3 Tinted outlines | Outlines are the darkest tone *of each material*, not one universal black | Asset palette check + zoomed capture read | Palette table + zoomed captures | Options-5 measured study |
| C4 Faces | At true 240×160, in a real scene: each duel-scale face's eyes sit separately (never one merged band), nose and mouth read; the gods carry their three expressions (stern / hurt / shout) | Eye gate on true-size scene captures, one per named figure | True-size capture per figure + scorer's sentence per face | Carter's face findings, options 5 (12:21) and 6 (12:36), 2026-11-06 |
| C5 Portraits | Every boss has a full-screen pre-duel portrait from its design painting; its title line is a **recorded** epithet — nothing invented; the painting's signature details are present (per-figure checklist in the scorecard) | Checklist against the design sheets + record check on the epithet's source | Portrait captures + checklist | Options-6 proof, approved 2026-11-06 12:31; Record Bible §1 |
| C6 Animation | Frames and timing per action sit inside the researched bands: walk 4–8 frames; attack 3–8 frames with uneven timing (held anticipation, one-tick smear, recovery); idle 2–6; weapons are separate travelling sprites, never redrawn as part of the body | Frame strips + timing table from the build, counted | Frame strips per action | Animation timing research report; Minish Cap method |
| C7 Carter's five, verbatim | Each of Carter's 2026-11-06 rejections is a named line, scored per pass: **"too tall"** · **"blurry and smoothed out"** · **"detail gets lost"** · **"the character shouldn't be bigger than the trees"** · **flat, front-facing, no volume** (the options-4 rejection, "still not there," 12:13) | Eye gate on the pass's capture set, one sentence per line | Capture set + scorer's sentences | Carter's verdicts, 2026-11-06 09:29–12:13 — the loop's founding evidence |

### D — The record holds
| Gate | What it checks | How it's measured | Evidence | Source |
|---|---|---|---|---|
| D1 Record counts | Every named thing in the shipped games is classified RECORDED / GENERIC / INVENTED by the bible's method. **INVENTED must be 0.** GENERIC items are honestly labelled, never dressed as record | String/content audit of the shipped build against the bible's lists (machine search + eye confirmation) | Classification table per game | Record Bible. Baselines: v4 Casualties 8/7/2, v4 Tomb Robber 0/6/21 — v5 must move INVENTED to 0 in both |
| D2 No borrowed fragments | No name, text or carver from one tradition sits in another's game (the "VARIN CUT THIS" fault); no invented dialogue states tradition "facts"; the Archives' Keeper's name is not carried by any game NPC | String audit for the known fault patterns + dialogue read-through | Audit log + dialogue file | Record Bible §1 bans |
| D3 Relic identity | Every collectible carries its real name and one true line; the Tomb Robber's great relic is the named Aztec Sun Stone | Content audit against the bible's v5 map | Relic table | Record Bible v5 content map |

### E — Carter's gate
| Gate | What it checks | How it works | Evidence | Source |
|---|---|---|---|---|
| E1 Candidate rule | A build is offered to Carter **only** when A–D are all PASS | The completed scorecard travels with the build | Signed scorecard in the pass folder | The Gate Rule (Carter, 2026-11-04) applied to games |
| E2 Verdict intake | Carter's verdict — from his phone play — is recorded **verbatim** the same day, and converted into gate changes (new gates, changed thresholds, or "gate matches my eye") before the next pass is built | Verdict entry in the pass log + gate-change note in this document's history | Pass log; §4 history | Carter's order, 2026-11-06 13:10 |

---

## §3 — PASS PROTOCOL (who does what, where it lives)

- **Builder** — builds the pass from the previous pass's fix list (and nothing else). Delivers: the two .gba files, build notes, a shots folder, and the build's own frame strips and timing tables. The builder never scores.
- **Player** — an agent (or the coordinator) who runs Stage 1 only: the three profiles, telemetry, captures. Produces raw evidence, no opinions.
- **Scorer** — an independent agent who did not build and did not play. Works only from the evidence files + the scorecard. Every gate: PASS/FAIL + evidence filename + one sentence. The scorer may not consult the builder's notes for anything except file locations — build notes are claims, evidence is proof.
- **Coordinator (atlas)** — owns the loop: fires each stage, checks the scorecard is complete, issues the fix list, and is the only one who edits gates — between passes, for the two allowed reasons (§0.4), with the change written into §4.
- **Where everything lives:** `~/workspace/your_files/gba-roms/study-loop/` — `passes/pass-NN/` holds that pass's scorecard, telemetry, capture log and verdict record; `fix-lists/` holds the build order each pass produces; `evidence/` holds shared reference material. The system document itself lives with the games program at `~/workspace/goals/divine-archives-games-relics-and-interactives/files/gameplay-study-loop.md`.
- **Naming:** passes are numbered across both games together (pass 1 = v5). A pass covers both games; a game can pass its gates while the other fails — the fix list then covers only the failing game, and the candidate rule (E1) applies per game.

## §4 — GATE HISTORY (the loop learning, in writing)

- **2026-11-06** — Loop founded on Carter's order. Gates A1–E2 written from: his five verdicts of 2026-11-06; the options-5 measured sprite study; the options-6 proofs he approved; the animation timing research; the Record Bible (with v4 baselines Casualties 8/7/2, Tomb Robber 0/6/21). B2's difficulty bands are marked provisional — pass-1 telemetry is their first evidence.
- *(Future changes are appended here, dated, with the verdict or evidence that caused them. Nothing is ever edited silently.)*

## §5 — WHAT IS AUTOMATED AND WHAT IS AN EYE (stated plainly)

**Genuinely automatable today:** boot/coherence capture generation · whole-map reachability (BFS) · save-byte verification · frame-rate counting · telemetry (deaths, times, stuck points, unused rooms) from harness runs · colour and tone counts from asset files · figure heights measured in pixels · frame counts and timing tables from build assets · text-string audits (invented names, borrowed fragments, banned strings) · file fingerprints (MD5) tying a scorecard to the exact ROMs scored.

**Still an agent's eye — never dressed as automation:** whether a face *reads* (C4) · whether a figure has volume or is flat (C7) · whether a portrait looks like its painting (C5) · whether difficulty *feels* fair beyond the numbers (B2's bands catch extremes, not feel) · whether an epithet is truly recorded (D-gates' record checks need the record read, not just strings matched) · whether hit feel *feels* right (B5 counts frames; the feel is judged on the strips). Every eye gate names its evidence so Carter — or a later scorer — can overrule the eye that scored it. That is the design: judgment is allowed, hiding judgment inside a "measurement" is not.
