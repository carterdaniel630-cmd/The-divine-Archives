# NOTE — The VR War Room (spec filed; prototype first; NO BUILD AUTHORIZED)
### Prepared by atlas 2026-12-14 · status: LIVE as of 2026-12-14
### Authority: Carter's approval of the concept, 2026-12-14 15:42 ET (his words: the paper War Room is "what we have on paper" — he wants the virtual space he can operate in, organize in, and have that organization land on paper and then be pushed live)

## What this is

The War Room as a **virtual room** on the VR museum's WebXR stack
(Quest 2 floor), private to Carter. He steps in, sees the whole
operation, organizes items by hand, rules benches at true size — and
every action is recorded as data that atlas consumes, so the paper War
Room (`state-of-the-whole`) renders the same state. Flow: **VR (he
organizes) → paper (the flat War Room renders it) → staging packages →
live through the normal gates.** The Bench Rack — the one missing
standing Space in the adopted bench-layer end-state — lives inside the
room as a section.

Full spec: `~/workspace/goals/divine-archives-vr-museum/files/vr-war-room-spec-2026-12-14.md`
(zones, interactions, actions-log schema, hosting, budgets, build path;
**§10 Workshop Revision (2026-12-14 15:46 ET), §11 The Room Opens
Full, and the Send (15:48 ET), and §12 The Comm Layer (15:50 ET) are
controlling wherever they differ — §10 for the per-build menus, the
capability bridge, and working copies; §11 for the room's population
and the push path; §12 for talking to atlas and directing the loop
from inside the room**).

## The shape, in brief

- **Five zones:** whole-picture wall (estate state, read-only) ·
  organization table (items as physical pieces; grab/move = a state
  change across Backlog → In progress → Awaiting verdict → Ruled →
  Packaged) · Bench Rack (live benches with their receipts on their
  faces and verdict controls; no receipt, no verdict can be tapped) ·
  queue board (the loop's wake/merge state; a working surface for
  directing the loop since §12, not read-only) · asset
  scale area (one build at a time at true size, loaded on demand).
- **Opens full (§11):** the room's population renders from the same
  state home as the paper War Room — complete builds in a display
  gallery (already-shipped work on the Live shelf), awaiting-verdict
  builds on the Bench Rack, in-progress builds on the work benches
  with their menus live, parked builds dimmed in storage and never
  deleted. A state change on either side re-renders both; the room
  cannot drift from the record. The seed population is the Built
  Inventory of 2026-12-14, taken group by group.
- **One home per fact:** a state snapshot + an append-only actions log
  are the home; the VR room and the paper War Room are both renders of
  it. The room writes nothing anywhere except the log.
- **It is a workshop, not only a viewing room (§10):** every build
  carries its own action menu from its record — view items, parameter
  edits on a working copy (a relic's scale, palette/material from its
  approved variants, plaque preview; a sheet's version swap and
  standards-pass checklist; a room mock-up's arrangement and lighting
  states; a video bench's play and gate receipt), dispatches to atlas,
  and verdicts. Parameter changes are log actions with before/after
  values; they touch the working copy, never production.
- **The capability bridge:** menu items like "render this variant,"
  "package this for Claude," "run the gate check," and "file this as
  a bench note" dispatch to atlas through the log. Atlas consumes
  dispatches on its normal cycles, does the work under the standing
  rules, and the result returns as a room state update plus a desk
  receipt. **Asynchronous by design — minutes to hours, never live in
  the headset; chat remains the fast path.**
- **"Send to atlas for paper":** an export action on any build (or
  the table) sends its working state — parameters, arrangement,
  verdicts, notes — into the paper flow: flat War Room re-render plus
  the assembled build package. The live site is never a working copy.
- **Push-live — the Send (§11):** a finished build in the gallery
  carries a Send action — Carter's authorization tap. It ships the
  build itself: a true 3D asset's production model file, unchanged;
  a file build's real files (never a picture of them) as a packaged
  structural unit; a bench HTML build's source as the Claude
  hand-off. The gates then run as automatic checks with receipts —
  they verify, they do not re-decide — and the desk reports the
  outcome. A build that fails a check comes back to the room with
  the defect named on its face. Send replaces the *asking*, not the
  *checking*: it is not a bypass of the pre-ship gate.
- **The comm layer (§12):** Carter talks from inside the room the
  way he talks in chat. A comm channel captures his message —
  recorded voice note as the primary path (live speech-to-text in
  the headset browser is not reliable enough to be the record;
  atlas transcribes on consumption and the audio stands as the
  record), typed text as the second — and logs it verbatim as a
  `message` action. **His words in the room carry exactly the
  authority of his words in chat** — instructions, rulings, and
  record, no lesser standing — and the session's message log is
  filed as conversation record. Atlas's side shows on an **atlas
  board**: replies, receipts, results, and question cards, posted
  asynchronously on atlas's normal cycles; the board never pretends
  atlas is live in the room, and a card can be answered by voice or
  tap with chat-equal weight. The **Claude flow is operable from
  inside**: dictate a note for the loop, approve or hold a staged
  package, rule on queued items from the queue board — execution
  still travels the existing lane (atlas writes the staging notes;
  pushes follow the class ruling and runtime approvals). The room
  is single-user: only Carter's voice is ever in it, so nothing in
  the room can be instructed by anyone else.
- **Hosting:** private side only — Penguin on Carter's network at its
  number address for v1 (it sleeps; sessions are scheduled against a
  wake, and Quest reachability at that address is the prototype's
  first check). Never the public site; an unlinked public route was
  weighed and rejected as obscurity, not privacy.
- **Budgets:** the VR performance budget binds unchanged — Quest 2
  floor, locked 72 fps, ≤160 stereo draw calls / ≤350k tris visible,
  ≤5 lights, zero real-time shadows, masked transitions ≤400 ms,
  in-headset §7 certification or it didn't happen.

## Place in the queue

**Behind the Dec 19 merges.** The merge chain (#212→#213→#210, then
#226/#227) lands first in that wake; this package does not enter that
session and does not displace anything in the VR pilot's queue
position. When its turn comes it travels as a structural unit under
this cover note, with the spec and schemas as its Fact Packet.

## What is NOT authorized yet

- **No production build.** Nothing in this note authorizes Claude to
  build the VR War Room. The build order is: (1) atlas-side prototype
  (a bench, built under the adopted bench lifecycle, receipt first);
  (2) Carter's in-headset check on the Quest 2 — his verdict is the
  gate; (3) only on his yes does a production build package get
  written, as a separate note.
- **No hosting on the public site**, at any phase, under any path.
- **No multiplayer** — v1 is solo; the shared-live foundation is its
  own queued program and this room does not depend on it.
- **No path around the gates.** Verdicts, parameter edits,
  arrangements, and exports in the room enter the pipeline as data
  and packages. The one push action, **Send** (§11), is Carter's
  authorization tap on a finished build: the build itself ships into
  the pipeline and the gates (review, checks, Lighthouse, THE
  STANDARD, merge, deploy verified) run as automatic checks with
  receipts — a failure returns the build to the room with the defect
  named on its face. The gates are untouched by this design; the
  workshop edits working copies only — never the live site.
- **No sculpting.** Freehand geometry editing stays out of scope at
  every phase covered by this note; the room edits declared
  parameters, it does not model by hand.
- **No live atlas, no room-side credentials.** The comm layer (§12)
  authorizes no real-time atlas presence in the headset — atlas
  answers room messages on its normal cycles, and the atlas board
  must never present otherwise. The room holds no credentials and
  originates nothing in the repo: every loop note, approval, and
  ruling spoken in the room is executed by atlas through the
  existing lanes, exactly as if it had been typed in chat.

*Prepared under the Dec 14 fix-note class ruling (routine notes
executing existing rulings); this note is staged locally and pushes
with the next reported batch.*
