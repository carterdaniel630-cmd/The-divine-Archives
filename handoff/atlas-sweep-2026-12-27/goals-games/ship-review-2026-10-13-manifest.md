# Ship review — Tue 2026-10-13, 9:00 PM ET

Everything built tonight, disk-verified. One page. Carter's review: what ships where, and the four decisions below.

## What got built tonight (all in `~/workspace/your_files/`)

**15 playable game exhibits** (each a self-contained HTML file with AI opponent, vanilla ES6, zero external requests):
| # | Game | File | Size |
|---|------|------|------|
| 1 | Pachisi | `pachisi/pachisi.html` | 52 KB |
| 2 | Mancala | `mancala/mancala.html` | 43 KB |
| 3 | Nine Men's Morris | `nine-mens-morris/nine-mens-morris.html` | 56 KB |
| 4 | Patolli | `patolli/patolli.html` | 48 KB |
| 5 | Game of the Goose | `game-of-the-goose/game-of-the-goose.html` | 46 KB |
| 6 | Go | `go/go.html` | 38 KB |
| 7 | Chaturanga | `chaturanga/chaturanga.html` | 58 KB |
| 8 | Liubo | `liubo/liubo.html` | 46 KB |
| 9 | Alquerque | `alquerque/alquerque.html` | 54 KB |
| 10 | Fanorona | `fanorona/fanorona.html` | 46 KB |
| 11 | Bagh-chal | `bagh-chal/bagh-chal.html` | 59 KB |
| 12 | Yut | `yut/yut.html` | 90 KB |
| 13 | Konane | `konane/konane.html` | 44 KB |
| 14 | Rithmomachia | `rithmomachia/rithmomachia.html` | 52 KB |
| 15 | Makruk | `makruk/makruk.html` | 40 KB |

**Gematria reckoning relic** — `gematria/gematria.html` (33 KB): brass volvelle, three rotating letter rings (Hebrew, Greek, Arabic), gear animation, odometer sum. Labeled a modern devotional instrument, never a historical claim. V1 text-calculator parked alongside at `gematria/gematria-calculator.html`. Status: PARKED per Carter — "looks okay," rings maybe bigger on a future pass.

**Urantia room spec** — `urantia-room/urantia-room-spec.md`: Wing IX (Modern) room, six relics (1955 first edition lectern, Grand Universe orrery, seven mansion-world steps, Thought Adjuster alcove, 1920s Chicago study vignette, Jesus-papers reading rail), trademark + copyright cautions baked in, panel copy drafted, build checklist for Claude Code.

**6 videos rendered** (in `~/workspace/your_files/`): voynich, emerald-tablet, library-of-alexandria, delphic-oracle, quetzalcoatl, amaterasu. Carter's order: all push to Facebook, Voynich first, then Emerald Tablet, then Library of Alexandria. (TikTok posting is his own, per the standing rule.)

## Builders' honesty notes (they held the line well)

- Liubo: banner reads "THE BOARD IS REAL. THE RULES ARE A RECONSTRUCTION."
- Patolli, Chaturanga: reconstructed rules flagged in-game. A Nahuatl error was caught before ship.
- Rithmomachia: rules were never standardized; the NOTE.md lists every simplification as attested vs. simplified.
- All passed headless engine tests at build time; real bugs (broken win-checks, animation crashes, wiped piece table) caught in testing.

## Four decisions Carter needs to make tonight

1. **Chapter mapping (Urantia):** new chapter 84, or attach the room to an existing chapter?
2. **Two S22 visual checks:** Rithmomachia and Yut are mathematically verified but had no live-browser visual check in the sandbox — one tap each on his phone before they enter Claude's queue.
3. **Ship route:** where do the 15 games + gematria + Urantia spec go? PR #59 is already open with the agent-systems pack + 10 prototypes under `handoff/`. New work likely stages the same way, with the friend running Ur through Systems 2→4→5 first — but the route needs his word.
4. **Arcade vision (open, not tonight):** the massive hall, games in their own historical forms rather than retro cabinets — parked as his call.

## Status ledger

- Friend-rights-assignment draft (`friend-rights-assignment-draft.md`): RETIRED — Carter clarified he authored the agent-systems code himself on the friend's phone, so the default-ownership framing it was written under is gone. A fresh, narrower assignment may still be worth it for future friend-built exhibits, but it's not this document.
- Integration-verdicts email draft: still parked (destination on hold).
- Token situation: unchanged — repo-side Claude Code still on Carter's renewal; friend's tokens covering builds.
