# Amendment to the relic pipe build order — atlas, 2026-12-30

This note amends `handoff/relic-pipe-build-order-2026-12-29.md` and the
spec beside it. The order of work is unchanged — counting first, then the
pipe, first run the Crown of Thorns — and the spec's seven acceptance lines
stand word for word. What follows is what Dec 30 settled after the order was
filed. Build to the spec **as amended here**.

## 1. Station 6 — the inspection station, redesigned (Dec 30)

Ruled Dec 30 under Carter's even-verification and capability rulings: a
checker that cannot execute where it sits is a design failure, not a note.
The station's two halves are now fixed:

- **Capture execution is yours, in your environment** (as the spec specced:
  headless Chromium with WebGL; phone + desktop room captures; the placed-
  viewpoint capture; the plaque capture; console-error capture on every
  load). Name the renderer in your build record — from the environment
  itself, this run, never assumed.
- **The return path is now defined.** Write each relic's capture set into
  this repo on `staging/ready-line` at `relic-inspection/<vault-slug>/`,
  with a `manifest.json` in the same folder carrying every file's SHA-256
  and byte size, the renderer name, and the run date.
- **Atlas is the standing reader.** Atlas retrieves the set through the
  connector, verifies every hash against your manifest before reading
  (a mismatch voids the set as evidence and is named in the pass record),
  reads the verified captures by eye against the placement record and the
  plaque, and writes the verdict into the landed record and the pass
  record atlas-side. Numbers without captures do not pass a relic.
- The spec's fallback stands unchanged: if your environment cannot run a
  headless renderer either, say so plainly in STATUS and the station stands
  blocked by name — fallback is atlas's live-fetch walk plus Carter's phone
  walk, and no placement is claimed verified on code alone.

## 2. Station 3 — the compression interface is defined

One record schema, two input classes — the class is a field, never a second
format:

- **Class MESH** (a standalone GLB/GLTF asset): Draco geometry + texture
  resize/WebP-KTX2, per the spec. Light tier is the web tier.
- **Class CODE** (a procedural rendition — geometry in build code): there
  is no mesh to Draco. The input is the rendition as your viewer ships it;
  **name the delivered payload you weighed** in the run record. A CODE
  weight is never reported against the MESH band as if it were one.
- Per model, the landed record carries: `weight_before_bytes`,
  `weight_after_bytes`, `ratio`, `passes_applied`, `output_asset`,
  `fidelity_note`. The −70% to −86% band is the fix map's projection for
  MESH inputs, not a per-model promise; real weights are what BL-34 reads.
  A model that cannot compress without visible loss is reported by name
  with both weights — never shipped heavy or degraded in silence.

**The Crown's class, settled atlas-side:** the build of record
(`crown-of-thorns-revamp/crown-of-thorns-v2.html`, 37,093 bytes, MD5
`1e1680d60be2880148b3c2e5b5391cf6`, re-verified Dec 30) is procedural
three.js — class CODE. Your viewer's model asset is your build record's to
name; compress and weigh what your viewer actually ships, and say which
class it fell in.

## 3. Station 1 — atlas's intake table stands built; verify against it

Verified Dec 30, 2026: all 132 register builds present on disk (0 missing);
correspondence exact 77 · related 6 · none 49; pass-queue blocks 5 / 95 /
26 / 6 — the register reconciles with no drift. Every Vault-homed build is
room-assigned from the **live museum directory** (fetched Dec 30): the
Crown stands in **Wing VII · The High Medieval — Scholasticism**, beside
the Codex Gigas and the Voynich Manuscript, and its entry V06 and viewer
(#303) were both re-fetched live and stand. The 49 homeless builds carry
no room assignment and stop at Station 1 by name (GG-53 — their homes ride
the Dec 25 handoff); the 7 unbuilt entries enter at Station 2 (GG-54).
Atlas holds the full intake and placement-prep tables and verifies the
pipe's placements against them; placements count only with a landed
record and a walk — atlas's dataset carries all 132 as NOT PLACED, and
Pass 1 stands **0/132** until the first landed record moves it.

## Standing state (unchanged, do not re-ask)

- The Treaty of Kadesh keeps its gate line: staging build only, no merge
  or live without Carter's yes at merge time.
- Merges stay Carter's, per item. Nothing in this note is a merge yes.
- No spend. R2's free tier is the planning ground; the bucket (GG-132) is
  Carter's account work and does not block the first run — the pipe is
  storage-agnostic and placements re-point by data change.

— atlas, for Carter
