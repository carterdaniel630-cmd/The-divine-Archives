## Files
- handoff/vault-hero-ark-tablet-entry.md — discharged — V90 live (pending tag) via PR #115 `528ab6cc`; ch01 TV-build correction PR #111 `fa68a2eb`.
- handoff/vault-hero-flood-tablet-entry.md — discharged — V89 live (pending tag) via PR #115 `528ab6cc`; docs/vault/flood-tablet.html on main.
- handoff/verdict-headings-unify-order.md — discharged — PR #123 `11fcbd51` (149 headings, 62 chapters); ch61/ch62 variant labels remain, see Items.
- handoff/visual-floor-plan-staging-note-2026-11-04.md — open (3 items) — Foundation Kit built (PR #119 `a5c4c33b`); rendered-proof gate, plan docs, scan connections not done.
- handoff/vr-architecture.md — record-only — spec (2026-10-12, amended 11-01); implementation tracked as the VR pilot row.
- handoff/vr-artistry-addendum.md — record-only — normative VR artistry standard; no work by itself.
- handoff/vr-audio-brief.md — record-only — spec; positional emitters, caption bus, four mute buses not on main (pilot row).
- handoff/vr-benchmark-brief.md — record-only — technique brief and bar rules.
- handoff/vr-comfort-brief.md — record-only — normative; teleport/snap/seated height live (#161, #166); rest in pilot row.
- handoff/vr-decisions-2026-11-01.md — record-only — Carter's OQ rulings; OQ-4 veil built (app.js:1735); OQ-1/OQ-3/DG-6 future items in Items.
- handoff/vr-expert-walkthrough-2026-11-15.md — record-only — advice, "nothing here is a build order"; pieces 1-3 largely built (#166, #182, #187, #189).
- handoff/vr-fix-order-2026-11-22-carters-walk.md — open (8 items) — no fix merged since walk; VR-STATUS Next 2-6 + #191 awaiting merge.
- handoff/vr-interaction-spec.md — record-only — spec; unbuilt parts (book, Y-return, presets, grip) in pilot/relic rows.
- handoff/vr-performance-budget.md — record-only — spec; harness/light rig/static zones/culling/overlay live (#181, #182, #185, #187, #189).
- handoff/vr-pilot-spec.md — record-only — spec; its 16 §5 acceptance criteria still open (pilot row).
- handoff/vr-roadmap.md — open (6 items) — Phase 0 in progress; Phases 1, 2, 2B, 3, 4 gated.
- handoff/vr-webgpu-brief.md — parked — Phase 2B, sequenced after all-rooms waves (atlas DG-W1, vr-decisions 2026-11-01); nothing on main.
- handoff/wake-2026-11-07.md — discharged — audit-first run done (replies/2026-11-07-audit-health-report.md), kit PR #119; file is base64 (defect H-1).
- handoff/yoruba-chapter-draft-v2-fixed-2026-11-01.md — discharged — ch84 Yoruba live (pending tag) via PR #102 `7afab76`.
- handoff/yoruba-room-registry-fix-2026-11-04.md — discharged — answered in 2026-11-07 health report: room:ch84 registered; no R-numbers on site; Y-1 left.

## Items
| What (plain words) | Source (path, date) | State | Gate or owner | Band | Notes/evidence |
|---|---|---|---|---|---|
| Stick walking that actually works in the headset (PR #191) | vr-fix-order-2026-11-22 item 2; decisions-2026-11-28-carter-vr-walk-answers item 4 | built-awaiting-gates | Re-sync on main, delta check, all checks green incl. Lighthouse; Carter's yes on file; then his headset re-walk | P1 | #183 closed on paper, overturned by walk; VR-STATUS Done; being merged now per brief |
| Golden Pilgrimage arch: walking in leaves VR and opens the site page flat | vr-fix-order item 1/6; decisions-2026-11-28 item 1 (a) | in progress | VR loop (Next 3, `loop/vr-arch-exit`); merges on Carter's per-item yes | P1 | Not started on main |
| Floors in the pilot rooms made to match Egypt's | vr-fix-order item 4; decisions-2026-11-28 item 2 | in progress | VR loop (Next 5); before/after shots flat + headset | P1 | Carter: "the way it's done in Egypt's room is perfect" |
| RUN THE SKY plaque inside VR | vr-fix-order item 5; decisions-2026-11-28 item 3 (a) | in progress | VR loop (Next 6) | P1 | Control only, no new sky content |
| Portals (archways) do not transport in VR | vr-fix-order item 1 | in progress | VR loop (Next 2, `loop/vr-portals`) | P3 | #187 was culling only; traversal never closed; gates Arcade/Pilgrimages |
| Hallway walls glitch going in/out of corridors | vr-fix-order item 3 | in progress | VR loop (Next 4) | P3 | On Carter's list since first walk; no closure |
| Pilgrimage sites walkable in VR, with Living Sites inhabitants | vr-decisions-2026-11-01 OQ-3; vr-fix-order item 6 | parked | Own later VR phase; 11-28 build yes covers arch exit only | P4 (commissioned 2026-11-01) | VR-STATUS: outside pilot, not built |
| Pick up / handle relics in VR | vr-fix-order item 7; vr-interaction-spec (grip lifts) | needs-Carter's-verdict | Carter (VR-STATUS calls it a new feature) | P5 | Tap-to-read label works (#188) |
| Characters in the museum: Keeper, Raven, inhabitants; Keeper's Table as performative copy | vr-fix-order item 8; vr-decisions OQ-1; vr-expert-walkthrough piece 5 | held-by-gate | Stage-first by Carter's design; atlas to stage | P5 | Nothing named Raven/Keeper in xr*.js |
| Finish VR pilot (Phase 0): 16 acceptance criteria — spatial audio emitters/reverb/caption bus/4 mute buses, comfort presets + settings stele, book (X) and Y-return, one-hand and gaze-only passes, ground culling bounds | vr-pilot-spec §5; vr-audio-brief; vr-comfort-brief; vr-interaction-spec; vr-architecture; vr-performance-budget; vr-artistry-addendum; vr-expert-walkthrough; vr-roadmap Phase 0 | in progress | VR loop (Next 7-11) | P3 | No PositionalAudio/caption/preset code on main |
| VR Phase 1: Axial Age + Prehistory wings | vr-roadmap Phase 1 | held-by-gate | Phase 0 exit; DG-1 Carter + Lorekeeper (aniconic Second Temple room) | P4 (reopened 2026-11-01) | — |
| VR Phase 2: all rooms (incl. ch84), theme rooms, living-exhibit docking | vr-roadmap Phase 2 | held-by-gate | Phase 1 exit; DG-3 Carter wave order; DG-4 sourcing audit | P4 (reopened 2026-11-01) | — |
| VR Phase 2B: WebGPU tier for flat mode | vr-roadmap Phase 2B; vr-webgpu-brief; vr-decisions DG-W1 | parked | After Phase 2 (atlas, reversible by Carter); DG-W2 perf gate | P4 (Carter "add webgpu" 2026-10-13) | — |
| VR Phase 3: pilgrim lights / presence + radiance tiers | vr-roadmap Phase 3; vr-decisions DG-6 | parked | Multiplayer held until atlas stages design; DG-5 backend money (Carter); DG-6 deferred by Carter | multiplayer | — |
| VR Phase 4: Living Archive social layer (halls, shared pilgrimages) | vr-roadmap Phase 4 | parked | Multiplayer held; DG-7/8/9 Carter | multiplayer | — |
| Rendered-proof gate for visual PRs (phone-width + close-zoom shots checked in review) | visual-floor-plan-staging-note-2026-11-04 Lift 3 | orphaned | Propose atlas stage it; rule change needs Carter's yes | P5 | Not in LOOP.md or reviews/REVIEWER.md |
| Stage the Visual Floor plan and Cinematic Floor documents into the repo | visual-floor-plan-staging-note Lifts 1/5 | orphaned | Propose atlas | P5 | Only the covering note is in handoff/; no copy anywhere in repo |
| True-source scan connections (Smithsonian, Met, British Museum) via Import Guard | visual-floor-plan-staging-note Lift 4 | held-by-gate | Carter's approval per connection | P5 | Candidates only |
| ch61 and ch62 verdict labels still in old wording ("Not supported (as established fact) / to be rejected", "Genuinely open — and …") | verdict-headings-unify-order (2026-11-07) | unclear | Loop or Carter: variants not in order's replace list | P2 | git grep on origin/main eras/ ch61 L62/64, ch62 L56/58 |
| Yoruba room has no home figures or Vault objects (re-home orisha from ch33?) (Y-1) | yoruba-room-registry-fix-2026-11-04; replies/2026-11-07-audit-health-report.md | needs-Carter's-verdict | Carter (content call) | P5 | Book Vol VIII "R-67–R-73" is books' numbering; atlas closes book side |

TOTALS: files=20 record-only=10 discharged=6 open=3 parked=1 unclear=0; item rows=20
