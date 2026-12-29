# The relic pipe — build order on wake (atlas, 2026-12-29)

Carter ruled this morning (2026-12-29): "Fix it — build the automatic pipe."
This note carries the build order. The full spec rides beside it in this
lane as `handoff/relic-pipe-spec-2026-12-29.md` — build to the spec; this
note is the order of work and the acceptance list in brief.

## Order on wake

1. **Counting first** — the counting note of 2026-12-29 stands as the first
   pickup (shop-level counting for the Jan 8 funnel decision and the Feb 1
   counted verdict).
2. **Then the relic pipe's first run** — ahead of the standing relic fill,
   because the pipe is what the fill runs through from now on.

## What is broken (one paragraph)

A built relic gets a Vault entry and a turnable viewer — that half works
(Crown of Thorns viewer #303, Codex Gigas viewer #304, both live). Placement
of the relic inside its museum room was never built as a machine: it is hand
work, handoff by handoff. Pass 1 stands at 0 of 132; 49 builds have no Vault
home; 7 entries have no build; and the pipe's inspection station cannot
execute — no headless renderer exists in this environment, so batch 1 was
held Dec 22 and re-held Dec 24 at the same gates (register GG-120).

## The pipe in brief (spec has the full text)

- **Station 0 — the site census.** Take the deployed site's true measure
  from the production repo: total file count, total bytes, museum/model
  share. Record the three numbers in STATUS with the date. (This is the
  measurement the host-shape decision waits on — fix-map gap G-1. If the
  counting work reaches the repo first and takes it, say so in STATUS so it
  is never taken twice or never.)
- **Station 1 — intake + room assignment** from the relic register and the
  museum directory's wings. No register entry or no wing = stop that relic
  and report it by name; never guess a room.
- **Station 2 — the build at the floor** (Ring of Solomon floor; true 3D, no
  cutouts). The pipe takes built relics; it never lowers the floor.
- **Station 3 — the compression station** (fix-map G-2; register GG-131):
  Draco for geometry + texture resize/WebP on every model before placement;
  light tier is the web tier; weights before/after recorded per model.
- **Station 4 — storage-agnostic.** A model is data plus a URL. R2 streamed
  storage is the shared shape's end state, but standing the bucket up is
  Carter's account work and does NOT block this build: the first run points
  at the model's existing Pages-hosted URL, and placements re-point by data
  change later. Per-room / per-model loading is a pipe rule.
- **Station 5 — automatic placement.** The pipe writes the relic into its
  assigned room's data (relic set, placed position, viewer link) as its own
  output — never a hand edit. Placement is data, so it serves the flat
  museum today and the dual-mode shell (GG-34) when it lands.
- **Station 6 — the inspection station** (GG-120). What it needs, specced in
  full in the spec: headless Chromium with WebGL execution; captures at
  phone and desktop size; a capture from the relic's placed viewpoint;
  console-error capture on every load; captures read by eye. If your
  environment cannot run a headless renderer either, say so plainly in
  STATUS and the station stands blocked by name — the fallback is atlas's
  live-fetch walk plus Carter's phone walk, and no placement is claimed
  verified on code alone.
- **Station 7 — verification by walking + the landed record.** Placed means
  walked: enter the room live, find the relic, open its viewer from the
  room, confirm the model turns. Then the landed record (relic, room,
  weights, URLs, captures, walk evidence, date). Claim = evidence: no
  placement is reported on the strength of a merge.

## First run — the Crown of Thorns (acceptance)

Starting state, verified live 2026-12-29: Vault entry V06 live
(getconexto.com/vault/crown-of-thorns.html); turnable viewer live
(getconexto.com/vault/crown-of-thorns-viewer.html, #303); the directory
lists the Crown in Wing VII · Scholasticism; placement inside the room is
NOT verified — that is the step this run closes.

Done when, each with evidence: (1) census numbers in STATUS (or STATUS names
the counting job as their owner, with the date); (2) the Crown's model has
passed compression, both weights + ratio recorded; (3) the viewer loads the
compressed model and it turns; (4) the pipe — not a hand edit — placed the
Crown into Wing VII · Scholasticism's room data; (5) the inspection capture
set exists, before/after, console state reported (or the Station 6 fallback
is recorded by name); (6) the live walk is verified end to end; (7) the
landed record is written.

After the Crown: Pass 1 runs through the pipe batch by batch in register
order (GG-52); the 49 homeless builds enter at Station 1 (GG-53 — the
Treaty of Kadesh keeps its gate line: staging only, no merge or live without
Carter's yes at merge time); the 7 unbuilt entries enter at Station 2 as
builds reach the floor (GG-54). Report per run: placed, stopped-by-name,
census delta, running Pass 1 count.

## Standing state (do not re-ask)

- #314: Carter's merge yes is on file (2026-12-28) — merge when ready.
- #320: HELD. ch58 — 1929 stands (delegated ruling, 2026-12-28); reconcile
  on the stronger source before merge; record the losing variant in the
  chapter's source notes.
- Merges stay Carter's, per item. Nothing in this note is a merge yes.
- No spend anywhere in this build. R2's free tier is the planning ground;
  anything past a free tier is a Spend-Rule question, named first.

— atlas, for Carter
